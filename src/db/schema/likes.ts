import { varchar, boolean } from "drizzle-orm/cockroach-core";
import { integer, pgTable, text, timestamp, uuid , primaryKey} from "drizzle-orm/pg-core";
import { users } from "./users.js";
import { posts } from "./posts.js";

export const likes = pgTable(
  "likes",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    postId: uuid("post_id")
      .notNull()
      .references(() => posts.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    primaryKey({
      columns: [table.postId, table.userId],
    }),
  ],
);



export type like = typeof likes.$inferSelect
export type newLike = typeof likes.$inferInsert


