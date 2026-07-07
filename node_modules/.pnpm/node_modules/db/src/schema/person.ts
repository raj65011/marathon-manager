import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
  date,
} from "drizzle-orm/pg-core";

export const persons = pgTable("persons", {
  id: uuid("id").defaultRandom().primaryKey(),

  participantNumber: varchar("participant_number", { length: 20 })
    .notNull()
    .unique(),

  fullName: varchar("full_name", { length: 150 })
    .notNull(),

  mobile: varchar("mobile", { length: 15 })
    .notNull(),

  email: varchar("email", { length: 150 })
    .notNull(),

  gender: varchar("gender", { length: 20 }),

  dateOfBirth: date("date_of_birth"),

  city: varchar("city", { length: 100 }),

  state: varchar("state", { length: 100 }),

  country: varchar("country", { length: 100 })
    .default("India")
    .notNull(),

  mobileVerified: boolean("mobile_verified")
    .default(false)
    .notNull(),

  emailVerified: boolean("email_verified")
    .default(false)
    .notNull(),

  status: varchar("status", { length: 20 })
    .default("ACTIVE")
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});