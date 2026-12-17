import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";

const loadEnvFile = (filePath: string) => {
  if (!existsSync(filePath)) return;
  const content = readFileSync(filePath, "utf8");
  for (const rawLine of content.replaceAll("\r\n", "\n").split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separatorIndex = line.indexOf("=");
    if (separatorIndex === -1) continue;
    const key = line.slice(0, separatorIndex).trim();
    if (!key || process.env[key]) continue;
    let value = line.slice(separatorIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
};

loadEnvFile(resolve(process.cwd(), ".env.local"));
loadEnvFile(resolve(process.cwd(), ".env"));

const databaseUrl =
  process.env.DATABASE_URL_UNPOOLED?.trim() || process.env.DATABASE_URL?.trim();

if (!databaseUrl) {
  console.error(
    "Missing DATABASE_URL_UNPOOLED or DATABASE_URL. Run `neon env pull` or set it in .env.local.",
  );
  process.exit(1);
}

const migrationsDir = resolve(process.cwd(), "db", "migrations");
const migrationFiles = readdirSync(migrationsDir)
  .filter((name) => name.endsWith(".sql"))
  .sort();

const sql = neon(databaseUrl);

for (const file of migrationFiles) {
  const fullPath = resolve(migrationsDir, file);
  const content = readFileSync(fullPath, "utf8");
  const statements = content
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);

  console.log(`Running migration ${file} (${statements.length} statements)...`);
  for (const statement of statements) {
    await sql.query(statement);
  }
}

console.log(`Applied ${migrationFiles.length} migration file(s).`);
