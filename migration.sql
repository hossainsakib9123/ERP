-- Seed Route 01 (the portal's BUS-01) so live tracking works out of the box.
INSERT INTO "buses" ("id", "code", "name")
VALUES (1, 'BUS-01', 'Route 01: Talwandi – Vigyan Nagar Express');
--> statement-breakpoint
SELECT setval(pg_get_serial_sequence('buses', 'id'), (SELECT MAX("id") FROM "buses"));
--> statement-breakpoint
INSERT INTO "bus_stops" ("bus_id", "seq", "name", "lat", "lng") VALUES
  (1, 0, 'Talwandi Main Circle',  25.1440, 75.8470),
  (1, 1, 'Keshavpura Square',     25.1535, 75.8320),
  (1, 2, 'Vigyan Nagar Sector-3', 25.1630, 75.8560),
  (1, 3, 'Chhawani Flyover North', 25.1760, 75.8620),
  (1, 4, 'Main Campus Gate',      25.1900, 75.8500);
--> statement-breakpoint
INSERT INTO "devices" ("imei", "bus_id", "label")
VALUES ('PHONE-TEST-1', 1, 'Test phone (use /phone)');
