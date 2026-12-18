import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import "dotenv/config";
import { relations } from "./relations.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in environment variables");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

pool.on("connect", () => {
  console.log("Database connected!");
});
pool.on("error", (err) => {
  console.error("Database connection error", err);
});

export const db = drizzle({ client: pool , relations : relations});

