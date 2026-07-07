import {
  pgTable,
  uuid,
  varchar,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";

import { persons } from "./person.js";

export const singerProfiles = pgTable("singer_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),

  personId: uuid("person_id")
    .notNull()
    .references(() => persons.id, {
      onDelete: "cascade",
    }),

  singerType: varchar("singer_type", {
    length: 20,
  }).notNull(),

  yearsExperience: integer("years_experience")
    .default(0)
    .notNull(),

  preferredLanguage: varchar("preferred_language", {
    length: 50,
  }),

  preferredGenre: varchar("preferred_genre", {
    length: 50,
  }),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
}); 