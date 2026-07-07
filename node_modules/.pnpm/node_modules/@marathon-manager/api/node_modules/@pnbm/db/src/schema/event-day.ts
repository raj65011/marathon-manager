import {
  pgTable,
  uuid,
  integer,
  date,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

import { events } from "./event.js";

export const eventDayStatusEnum = pgEnum("event_day_status", [
  "PLANNED",
  "ACTIVE",
  "COMPLETED",
]);

export const eventDays = pgTable("event_days", {

  id: uuid("id")
    .defaultRandom()
    .primaryKey(),

  eventId: uuid("event_id")
    .references(() => events.id, {
      onDelete: "cascade",
    })
    .notNull(),

  dayNumber: integer("day_number")
    .notNull(),

  date: date("date")
    .notNull(),

  status: eventDayStatusEnum("status")
    .default("PLANNED")
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});