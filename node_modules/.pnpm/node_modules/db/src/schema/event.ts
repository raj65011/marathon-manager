import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const events = pgTable("events", {

  id: uuid("id").defaultRandom().primaryKey(),

  name: varchar("name", { length: 200 }).notNull(),

  shortCode: varchar("short_code", { length: 30 }).notNull(),

  description: text("description"),

  timezone: varchar("timezone", { length: 50 }).default("Asia/Kolkata"),

  status: varchar("status", { length: 30 }).default("DRAFT"),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});