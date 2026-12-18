import { varchar } from "drizzle-orm/cockroach-core";
import { pgTable, uuid } from "drizzle-orm/pg-core";

export const tags = pgTable("tags", {
  id: uuid("id").primaryKey().notNull(),
  tagName: varchar("tag_name", { length: 255 }).notNull(),
});


export type tag = typeof tags.$inferSelect
export type newTag = typeof tags.$inferInsert


