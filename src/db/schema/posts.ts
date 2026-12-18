import { varchar, boolean } from "drizzle-orm/cockroach-core";
import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./users.js";
import { date } from "drizzle-orm/mssql-core";

export const posts = pgTable("posts", {
  id: uuid("id").primaryKey().notNull(),
  authorId: uuid("author_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  commentCount: integer("comments_count").default(0).notNull(),
  content: varchar("content").notNull(),
  likeCount: integer("like_count").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull().$onUpdate(() => new Date()),
});



export type post = typeof posts.$inferSelect
export type newPost = typeof posts.$inferInsert


