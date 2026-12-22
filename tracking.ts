// Route-progress and status calculations for live bus tracking.
// Pure functions only: no database access here, so the logic is easy to reason about and reuse.

export interface Stop {
  name: string;
  lat: number;
  lng: number;
}

export interface Fix {
  lat: number;
  lng: number;
  speedKmh: number;
  recordedAt: Date;
}

export type TripStatus = "live" | "offline" | "finished" | "no_data";

export interface BusStatus {
  busId: number;
  busCode: string;
  status: TripStatus;
  tripRunning: boolean;
  lat?: number;
  lng?: number;
  speedKmh?: number;
  secondsAgo?: number;
  updatedAt?: string;
  nextStopIdx?: number;
  etaMinutes?: number[];
  stops: Stop[];
}

/** A bus is offline when its last fix is older than this. */
export const OFFLINE_AFTER_S = 120;
/** Fixes older than this are treated as a previous day's trip (no data today). */
export const NO_DATA_AFTER_S = 12 * 60 * 60;
/** Radius around a stop that counts as "at" the stop. */
const AT_STOP_M = 150;
/** Floor speed for ETAs, so a bus waiting at a signal doesn't show "∞ min". */
const MIN_ETA_SPEED_KMH = 18;

const EARTH_R = 6_371_000;
const rad = (d: number) => (d * Math.PI) / 180;

/** Great-circle distance in metres. */
export function haversineM(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_R * Math.asin(Math.sqrt(h));
}

/** Distance along the route (metres) of the point on the route nearest to `p`. */
function distanceAlongRoute(stops: Stop[], cum: number[], p: { lat: number; lng: number }): number {
  // Local equirectangular projection around the point: accurate enough at city scale.
  const kx = Math.cos(rad(p.lat)) * EARTH_R * (Math.PI / 180);
  const ky = EARTH_R * (Math.PI / 180);
  let best = Infinity;
  let along = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    const ax = (stops[i].lng - p.lng) * kx, ay = (stops[i].lat - p.lat) * ky;
    const bx = (stops[i + 1].lng - p.lng) * kx, by = (stops[i + 1].lat - p.lat) * ky;
    const dx = bx - ax, dy = by - ay;
    const len2 = dx * dx + dy * dy || 1e-9;
    const t = Math.max(0, Math.min(1, (-ax * dx - ay * dy) / len2));
    const d = Math.hypot(ax + dx * t, ay + dy * t);
    if (d < best) {
      best = d;
      along = cum[i] + (cum[i + 1] - cum[i]) * t;
    }
  }
  return along;
}

export function computeStatus(
  bus: { id: number; code: string },
  stops: Stop[],
  last: Fix | null,
  now = Date.now(),
): BusStatus {
  const base = { busId: bus.id, busCode: bus.code, stops };
  if (!last) return { ...base, status: "no_data", tripRunning: false };

  const secondsAgo = Math.max(0, Math.round((now - last.recordedAt.getTime()) / 1000));
  if (secondsAgo > NO_DATA_AFTER_S) return { ...base, status: "no_data", tripRunning: false };

  const position = {
    lat: last.lat,
    lng: last.lng,
    secondsAgo,
    updatedAt: last.recordedAt.toISOString(),
  };

  if (stops.length < 2) {
    const status: TripStatus = secondsAgo > OFFLINE_AFTER_S ? "offline" : "live";
    return {
      ...base, ...position, status, tripRunning: status === "live",
      speedKmh: status === "live" ? Math.round(last.speedKmh) : 0, nextStopIdx: 0, etaMinutes: stops.map(() => 0),
    };
  }

  const cum = [0];
  for (let i = 1; i < stops.length; i++) cum.push(cum[i - 1] + haversineM(stops[i - 1], stops[i]));

  const atEnd = haversineM(last, stops[stops.length - 1]) <= AT_STOP_M;
  const atStart = haversineM(last, stops[0]) <= AT_STOP_M && last.speedKmh < 3;

  if (atEnd) {
    return {
      ...base, ...position, status: "finished", tripRunning: false, speedKmh: 0,
      nextStopIdx: stops.length - 1, etaMinutes: stops.map(() => 0),
    };
  }

  const status: TripStatus = secondsAgo > OFFLINE_AFTER_S ? "offline" : "live";
  const along = atStart ? 0 : distanceAlongRoute(stops, cum, last);
  let nextStopIdx = cum.findIndex((d) => d > along + 30);
  if (nextStopIdx < 0) nextStopIdx = stops.length - 1;

  const metresPerMin = (Math.max(last.speedKmh, MIN_ETA_SPEED_KMH) * 1000) / 60;
  const etaMinutes = cum.map((d) => (d <= along ? 0 : Math.max(1, Math.ceil((d - along) / metresPerMin))));

  return {
    ...base,
    ...position,
    status,
    tripRunning: status === "live" && !atStart,
    speedKmh: status === "live" ? Math.round(last.speedKmh) : 0,
    nextStopIdx,
    etaMinutes,
  };
}
