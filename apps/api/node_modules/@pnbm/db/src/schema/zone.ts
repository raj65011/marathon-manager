import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

import { events } from "./event.js";

export const zones = pgTable("zones", {
  id: uuid("id").defaultRandom().primaryKey(),

  eventId: uuid("event_id")
    .notNull()
    .references(() => events.id, {
      onDelete: "cascade",
    }),

  code: varchar("code", { length: 30 }).notNull(),

  name: varchar("name", { length: 100 }).notNull(),

  type: varchar("type", { length: 50 }).notNull(),

  active: boolean("active").default(true).notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});