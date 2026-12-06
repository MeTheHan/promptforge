import fs from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

function readDatabaseUrl() {
  if (process.env.DATABASE_URL_UNPOOLED) return process.env.DATABASE_URL_UNPOOLED;
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    throw new Error("Missing .env.local and DATABASE_URL environment variable.");
  }

  const text = fs.readFileSync(envPath, "utf8");
  const match =
    text.match(/^DATABASE_URL_UNPOOLED=(.+)$/m) ||
    text.match(/^DATABASE_URL=(.+)$/m);

  if (!match) {
    throw new Error("DATABASE_URL not found in .env.local.");
  }

  return match[1].trim().replace(/^["']|["']$/g, "");
}

async function main() {
  const url = readDatabaseUrl();
  const sql = neon(url);

  const schemaPath = path.resolve(process.cwd(), "db/schema.sql");
  const raw = fs.readFileSync(schemaPath, "utf8");
  const statements = raw
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);

  for (const stmt of statements) {
    await sql.query(stmt);
  }

  const tables = await sql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
    ORDER BY table_name
  `;

  console.log(
    "Neon Postgres schema applied. Public tables:",
    tables.map((t) => t.table_name).join(", ")
  );
}

main().catch((err) => {
  console.error("Failed to apply schema:", err instanceof Error ? err.message : err);
  process.exit(1);
});
