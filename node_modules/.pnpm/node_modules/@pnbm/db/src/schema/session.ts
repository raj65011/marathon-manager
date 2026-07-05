import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  time,
  pgEnum,
} from "drizzle-orm/pg-core";

import { eventDays } from "./event-day.js";

export const sessionStatusEnum = pgEnum("session_status", [
  "PLANNED",
  "ACTIVE",
  "COMPLETED",
]);

export const sessions = pgTable("sessions", {

  id: uuid("id")
    .defaultRandom()
    .primaryKey(),

  eventDayId: uuid("event_day_id")
    .references(() => eventDays.id, {
      onDelete: "cascade",
    })
    .notNull(),

  name: varchar("name", { length: 100 })
    .notNull(),

  startTime: time("start_time")
    .notNull(),

  endTime: time("end_time")
    .notNull(),

  status: sessionStatusEnum("status")
    .default("PLANNED")
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});