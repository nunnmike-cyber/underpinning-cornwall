import { access, constants, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis as unknown as { dbPool?: pg.Pool; dbLocal?: Promise<PGlite> };

const FALLBACK_SCHEMA = `
create table if not exists leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  location text not null,
  property_type text not null,
  service text not null,
  description text not null,
  consent boolean not null,
  source_path text
);
create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_email_idx on leads (email);
`;

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.dbPool.query(text, params)).rows as T[];
  }
  const building =
    process.env.npm_lifecycle_event === "build" ||
    process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error(
      "DATABASE_URL is not set: declare the database in cursor-app.json and publish again",
    );
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query<T>(text, params)).rows;
}

async function startLocal(): Promise<PGlite> {
  const dataDir = await resolveLocalDataDir();
  const db = new PGlite(dataDir);
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set(
      (await db.query<{ name: string }>("select name from schema_migrations")).rows.map(
        (r) => r.name,
      ),
    );
    const migrationsDir = path.join(process.cwd(), "migrations");
    const files = (await readdir(migrationsDir).catch(() => [])).filter((f) =>
      f.endsWith(".sql"),
    ).sort();
    if (files.length === 0) {
      await db.exec(FALLBACK_SCHEMA);
    } else {
      for (const file of files.filter((f) => !done.has(f))) {
        const migration = await readFile(path.join(migrationsDir, file), "utf8");
        await db.transaction(async (tx) => {
          await tx.exec(migration);
          await tx.query("insert into schema_migrations (name) values ($1)", [file]);
        });
      }
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}

async function resolveLocalDataDir(): Promise<string | undefined> {
  const projectRoot = process.cwd();
  if (!process.env.VERCEL && (await isWritable(projectRoot))) {
    return path.join(projectRoot, ".pglite");
  }
  const tmpDir = path.join("/tmp", "underpinning-cornwall-pglite");
  await mkdir(tmpDir, { recursive: true });
  return tmpDir;
}

async function isWritable(dir: string): Promise<boolean> {
  try {
    await access(dir, constants.W_OK);
    return true;
  } catch {
    return false;
  }
}
