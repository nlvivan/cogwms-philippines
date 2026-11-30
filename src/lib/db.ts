import "server-only";
import { createClient, type Client } from "@libsql/client";
import fs from "node:fs";
import path from "node:path";

/**
 * Database client (libSQL / Turso).
 * - Local dev: falls back to a local SQLite file at data/church.db
 * - Production: set TURSO_DATABASE_URL (and TURSO_AUTH_TOKEN) to a Turso database
 */

declare global {
  // Cache the connect+init promise across dev hot-reloads.
  // eslint-disable-next-line no-var
  var __churchDbReady: Promise<Client> | undefined;
}

function createRawClient(): Client {
  const url = process.env.TURSO_DATABASE_URL || "file:data/church.db";
  const authToken = process.env.TURSO_AUTH_TOKEN;

  // Ensure the folder exists for a local file database.
  if (url.startsWith("file:")) {
    const file = url.slice("file:".length);
    fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  }

  return createClient({ url, authToken });
}

async function initSchema(client: Client): Promise<void> {
  await client.batch(
    [
      `CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        body TEXT NOT NULL,
        verse TEXT,
        date_label TEXT,
        published INTEGER NOT NULL DEFAULT 1,
        sort INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        event_date TEXT NOT NULL,
        time_label TEXT,
        place TEXT,
        published INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS announcements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tag TEXT NOT NULL,
        text TEXT NOT NULL,
        published INTEGER NOT NULL DEFAULT 1,
        sort INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        role TEXT,
        email TEXT,
        phone TEXT,
        address TEXT,
        birthdate TEXT,
        joined_date TEXT,
        notes TEXT,
        status TEXT NOT NULL DEFAULT 'approved',
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS prayer_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        request TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
    ],
    "write",
  );

  // Best-effort migration for databases created before members.status existed.
  try {
    await client.execute(
      "ALTER TABLE members ADD COLUMN status TEXT NOT NULL DEFAULT 'approved'",
    );
  } catch {
    // Column already exists — ignore.
  }
}

export async function getDb(): Promise<Client> {
  if (!globalThis.__churchDbReady) {
    globalThis.__churchDbReady = (async () => {
      const client = createRawClient();
      await initSchema(client);
      return client;
    })();
  }
  return globalThis.__churchDbReady;
}
