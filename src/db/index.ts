import "server-only";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Local dev: a SQLite file in ./data. Production: a Turso (libSQL) URL + auth token.
const url = process.env.DATABASE_URL || "file:./data/local.db";

const globalForDb = globalThis as unknown as { __libsql?: ReturnType<typeof createClient> };
const client =
  globalForDb.__libsql ?? createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
if (process.env.NODE_ENV !== "production") globalForDb.__libsql = client;

export const db = drizzle(client, { schema });
export { schema };

