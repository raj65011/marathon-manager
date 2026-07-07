import {
  pgTable,
  uuid,
  varchar,
  integer,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

import { applications } from "./application.js";

export const auditions = pgTable("auditions", {
  id: uuid("id").defaultRandom().primaryKey(),

  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, {
      onDelete: "cascade",
    }),

  videoUrl: varchar("video_url", {
    length: 500,
  }),

  score: integer("score"),

  decision: varchar("decision", {
    length: 20,
  })
    .default("PENDING")
    .notNull(),

  comments: text("comments"),

  reviewedBy: uuid("reviewed_by"),

  reviewedAt: timestamp("reviewed_at"),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});