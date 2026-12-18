import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: [
    "./src/db/schema/users.ts",
    "./src/db/schema/comments.ts",
    "./src/db/schema/posts.ts",
    "./src/db/schema/likes.ts",
    "./src/db/schema/post_tag.ts",
    "./src/db/schema/follows.ts",
    "./src/db/schema/tags.ts",
  ],
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
