import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

console.log("DB URL loaded:", connectionString ? "YES" : "NO");

if (connectionString) {
  const url = new URL(connectionString);

  console.log("Host:", url.hostname);
  console.log("Port:", url.port);
  console.log("Database:", url.pathname);
  console.log("Username:", url.username);
  console.log("Password length:", url.password.length);
}

const pool = new Pool({
  connectionString,
});

pool.on("error", (err) => {
  console.error("POOL ERROR:", err);
});

export const db = drizzle(pool);