import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  text,
} from "drizzle-orm/pg-core";

import { events } from "./event.js";
import { persons } from "./person.js";

export const applications = pgTable("applications", {
  id: uuid("id").defaultRandom().primaryKey(),

  eventId: uuid("event_id")
    .notNull()
    .references(() => events.id, {
      onDelete: "cascade",
    }),

  personId: uuid("person_id")
    .notNull()
    .references(() => persons.id, {
      onDelete: "cascade",
    }),

  status: varchar("status", {
    length: 30,
  })
    .default("PENDING")
    .notNull(),

  remarks: text("remarks"),

  appliedAt: timestamp("applied_at")
    .defaultNow()
    .notNull(),

  reviewedAt: timestamp("reviewed_at"),
});