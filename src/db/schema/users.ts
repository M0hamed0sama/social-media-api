import { varchar, boolean } from "drizzle-orm/cockroach-core";
import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  firstName: varchar("first_name", { length: 255 }).notNull(),
  lastName: varchar("last_name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  username:varchar("username").notNull().unique(),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull().unique(),
  bio: varchar("bio", { length: 512 }),
  emailVerified: boolean("email_verified").default(true).notNull(),
  gender: varchar("gender", {
    enum: ["male", "female", "other"],
  }),
  followersCount: integer("followers_count").notNull().default(0),
  folloingCount: integer("following_count").notNull().default(0),
  avatar: text("avatar_url"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull().$onUpdate(() => new Date()),
  dateOfBirth: varchar("date_of_birth", { length: 10 }).notNull(),
});


export type user = typeof users.$inferSelect
export type newUser = typeof users.$inferInsert


