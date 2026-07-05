import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

export const eventStatusEnum = pgEnum("event_status", [
  "DRAFT",
  "PLANNED",
  "LIVE",
  "PAUSED",
  "COMPLETED",
  "CANCELLED",
]);

export const events = pgTable("events", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: varchar("name", { length: 200 }).notNull(),

  shortCode: varchar("short_code", { length: 30 }).notNull(),

  description: text("description"),

  timezone: varchar("timezone", { length: 50 })
    .default("Asia/Kolkata")
    .notNull(),

  status: eventStatusEnum("status")
    .default("DRAFT")
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});