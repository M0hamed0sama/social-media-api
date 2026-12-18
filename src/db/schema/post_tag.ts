import { varchar } from "drizzle-orm/cockroach-core";
import { pgTable, uuid } from "drizzle-orm/pg-core";
import { posts } from "./posts.js";
import { tags } from "./tags.js";

export const postTag = pgTable("post_tag", {
  postId: uuid("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  tagId: uuid("tag_id").references(() => tags.id),
});



export type postTag = typeof postTag.$inferSelect
export type newPostTag = typeof postTag.$inferInsert


