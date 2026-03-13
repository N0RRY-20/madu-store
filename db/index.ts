import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL belum diatur di file .env");
}

// Koneksi ke PostgreSQL menggunakan postgres.js
const client = postgres(connectionString, { prepare: false });

export const db = drizzle(client, { schema });
