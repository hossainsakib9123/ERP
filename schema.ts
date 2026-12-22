import {
  pgTable,
  serial,
  integer,
  text,
  doublePrecision,
  real,
  boolean,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// A school bus. `id` is the number used in tracking URLs (/api/bus/1/status).
export const buses = pgTable("buses", {
  id: serial().primaryKey(),
  code: text().notNull().unique(), // matches the portal's route id, e.g. "BUS-01"
  name: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Ordered stops on a bus route. The last stop is the campus (trip end).
export const busStops = pgTable(
  "bus_stops",
  {
    id: serial().primaryKey(),
    busId: integer("bus_id").notNull().references(() => buses.id, { onDelete: "cascade" }),
    seq: integer().notNull(),
    name: text().notNull(),
    lat: doublePrecision().notNull(),
    lng: doublePrecision().notNull(),
  },
  (t) => [uniqueIndex("bus_stops_bus_seq_idx").on(t.busId, t.seq)],
);

// A GPS sender (hardware tracker or a phone running /phone) assigned to a bus.
export const devices = pgTable("devices", {
  id: serial().primaryKey(),
  imei: text().notNull().unique(),
  busId: integer("bus_id").notNull().references(() => buses.id, { onDelete: "cascade" }),
  label: text(),
  active: boolean().notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Accepted GPS fixes.
export const positions = pgTable(
  "positions",
  {
    id: serial().primaryKey(),
    busId: integer("bus_id").notNull().references(() => buses.id, { onDelete: "cascade" }),
    deviceId: integer("device_id").notNull().references(() => devices.id, { onDelete: "cascade" }),
    lat: doublePrecision().notNull(),
    lng: doublePrecision().notNull(),
    speedKmh: real("speed_kmh").notNull().default(0),
    recordedAt: timestamp("recorded_at", { withTimezone: true }).notNull(),
    receivedAt: timestamp("received_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("positions_bus_recorded_idx").on(t.busId, t.recordedAt)],
);
