// Live bus-tracking backend for the School ERP Portal.
//
//   POST /ingest                 GPS fix from a device (phone at /phone, or a hardware tracker)
//   GET  /api/bus/:id/status     current position, trip state and per-stop ETAs (JSON)
//   GET  /api/bus/:id/live       the same status pushed every few seconds (Server-Sent Events)
//
// Runs on Netlify Server because the live map's existing EventSource client holds an open stream.
import type { Config } from "@netlify/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { buses, busStops, devices, positions } from "../../db/schema.js";
import { computeStatus, haversineM, type BusStatus, type Stop } from "../../lib/tracking.js";

const MAX_BODY_BYTES = 4096;
const MAX_FIX_AGE_MS = 5 * 60_000; // drop fixes buffered for longer than this
const MAX_FUTURE_MS = 60_000; // tolerate small device clock drift
const MAX_PLAUSIBLE_KMH = 160; // reject GPS jumps faster than this
const SSE_TICK_MS = 2_000;
const SSE_MAX_MS = 10 * 60_000; // EventSource reconnects on its own after the stream ends
const STATUS_CACHE_MS = 1_500; // share one DB read between all viewers of a bus
const ROUTE_CACHE_MS = 60_000;

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

// ---------- device auth ----------

const digest = (s: string) => createHash("sha256").update(s).digest();

// DEMO MODE: until TRACKING_DEVICE_TOKEN is set, only the seeded test phone may post
// locations, with no token required. Once the variable is set, every device needs it.
const DEMO_DEVICE_IMEI = "PHONE-TEST-1";
const demoMode = () => !process.env.TRACKING_DEVICE_TOKEN;

function deviceAuthorized(imei: string, given: string): boolean {
  const expected = process.env.TRACKING_DEVICE_TOKEN;
  if (!expected) return imei === DEMO_DEVICE_IMEI;
  if (!given) return false;
  return timingSafeEqual(digest(given), digest(expected));
}

// ---------- cached reads ----------

type Route = { bus: { id: number; code: string }; stops: Stop[] };
const routeCache = new Map<number, { at: number; value: Promise<Route | null> }>();
const statusCache = new Map<number, { at: number; value: Promise<BusStatus | null> }>();

function getRoute(busId: number): Promise<Route | null> {
  const hit = routeCache.get(busId);
  if (hit && Date.now() - hit.at < ROUTE_CACHE_MS) return hit.value;
  const value = (async () => {
    const [bus] = await db.select({ id: buses.id, code: buses.code }).from(buses).where(eq(buses.id, busId));
    if (!bus) return null;
    const stops = await db
      .select({ name: busStops.name, lat: busStops.lat, lng: busStops.lng })
      .from(busStops)
      .where(eq(busStops.busId, busId))
      .orderBy(asc(busStops.seq));
    return { bus, stops };
  })();
  value.catch(() => routeCache.delete(busId));
  routeCache.set(busId, { at: Date.now(), value });
  return value;
}

async function latestFix(busId: number) {
  const [last] = await db
    .select({ lat: positions.lat, lng: positions.lng, speedKmh: positions.speedKmh, recordedAt: positions.recordedAt })
    .from(positions)
    .where(eq(positions.busId, busId))
    .orderBy(desc(positions.recordedAt))
    .limit(1);
  return last ?? null;
}

function getStatus(busId: number): Promise<BusStatus | null> {
  const hit = statusCache.get(busId);
  if (hit && Date.now() - hit.at < STATUS_CACHE_MS) return hit.value;
  const value = (async () => {
    const route = await getRoute(busId);
    if (!route) return null;
    return computeStatus(route.bus, route.stops, await latestFix(busId));
  })();
  value.catch(() => statusCache.delete(busId));
  statusCache.set(busId, { at: Date.now(), value });
  return value;
}

// ---------- handlers ----------

async function handleIngest(req: Request): Promise<Response> {
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ accepted: false, reason: "body too large" }, 413);
  let body: any;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ accepted: false, reason: "invalid JSON" }, 400);
  }

  const imei = typeof body?.imei === "string" ? body.imei.trim() : "";
  if (!imei || imei.length > 64 || !deviceAuthorized(imei, req.headers.get("x-device-token")?.trim() ?? "")) {
    return json({ accepted: false, reason: "unknown device or token" }, 401);
  }

  const [device] = await db
    .select({ id: devices.id, busId: devices.busId })
    .from(devices)
    .where(and(eq(devices.imei, imei), eq(devices.active, true)));
  if (!device) return json({ accepted: false, reason: "unknown device or token" }, 401);

  const lat = Number(body.lat), lng = Number(body.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180 || (lat === 0 && lng === 0)) {
    return json({ accepted: false, reason: "invalid coordinates" }, 422);
  }
  const speed = Number(body.speed);
  const speedKmh = Number.isFinite(speed) && speed >= 0 ? Math.min(speed, MAX_PLAUSIBLE_KMH) : 0;

  const now = Date.now();
  const ts = body.ts == null ? now : Number(body.ts);
  if (!Number.isFinite(ts) || ts > now + MAX_FUTURE_MS || ts < now - MAX_FIX_AGE_MS) {
    return json({ accepted: false, reason: "timestamp out of range" }, 422);
  }

  const prev = await latestFix(device.busId);
  if (prev) {
    const dtMs = ts - prev.recordedAt.getTime();
    if (dtMs <= 0) return json({ accepted: false, reason: "out-of-order fix" }, 422);
    const impliedKmh = (haversineM(prev, { lat, lng }) / 1000) / (dtMs / 3_600_000);
    if (dtMs < 10 * 60_000 && impliedKmh > MAX_PLAUSIBLE_KMH) {
      return json({ accepted: false, reason: "implausible jump" }, 422);
    }
  }

  await db.insert(positions).values({
    busId: device.busId,
    deviceId: device.id,
    lat,
    lng,
    speedKmh,
    recordedAt: new Date(ts),
  });
  statusCache.delete(device.busId);
  return json({ accepted: true, demoMode: demoMode() });
}

async function handleStatus(busId: number): Promise<Response> {
  const status = await getStatus(busId);
  return status ? json({ ...status, demoMode: demoMode() }) : json({ error: "bus not found" }, 404);
}

async function handleLive(req: Request, busId: number): Promise<Response> {
  if (!(await getRoute(busId))) return json({ error: "bus not found" }, 404);

  const enc = new TextEncoder();
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  let closed = false;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (chunk: string) => {
        if (!closed) controller.enqueue(enc.encode(chunk));
      };
      send("retry: 3000\n\n");
      const started = Date.now();
      try {
        while (!closed && !req.signal.aborted && Date.now() - started < SSE_MAX_MS) {
          try {
            const status = await getStatus(busId);
            if (status) send(`data: ${JSON.stringify(status)}\n\n`);
          } catch (err) {
            console.error("live status failed", err);
            send(": status unavailable\n\n");
          }
          await sleep(SSE_TICK_MS);
        }
      } finally {
        if (!closed) {
          closed = true;
          controller.close();
        }
      }
    },
    cancel() {
      closed = true;
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-store",
      connection: "keep-alive",
    },
  });
}

export default async (req: Request): Promise<Response> => {
  const { pathname } = new URL(req.url);

  try {
    if (pathname === "/ingest") return await handleIngest(req);

    const m = pathname.match(/^\/api\/bus\/(\d{1,9})\/(status|live)\/?$/);
    if (m) {
      if (req.method !== "GET") return json({ error: "method not allowed" }, 405);
      const busId = Number(m[1]);
      return m[2] === "status" ? await handleStatus(busId) : await handleLive(req, busId);
    }

    return json({ error: "not found" }, 404);
  } catch (err) {
    console.error("request failed", pathname, err);
    return json({ error: "internal error" }, 500);
  }
};

export const config: Config = {
  path: ["/api/*", "/ingest"],
  size: "small",
  scale: { min: 0, max: 1 },
};
