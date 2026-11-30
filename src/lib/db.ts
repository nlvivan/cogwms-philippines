import "server-only";
import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "church.db");

declare global {
  // Cache the connection across dev hot-reloads to avoid file locks.
  var __churchDb: Database.Database | undefined;
}

function createConnection(): Database.Database {
  fs.mkdirSync(DB_DIR, { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      username      TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS posts (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT NOT NULL,
      body        TEXT NOT NULL,
      verse       TEXT,
      date_label  TEXT,
      published   INTEGER NOT NULL DEFAULT 1,
      sort        INTEGER NOT NULL DEFAULT 0,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT NOT NULL,
      event_date  TEXT NOT NULL,      -- ISO 'YYYY-MM-DD'
      time_label  TEXT,
      place       TEXT,
      published   INTEGER NOT NULL DEFAULT 1,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS announcements (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      tag         TEXT NOT NULL,
      text        TEXT NOT NULL,
      published   INTEGER NOT NULL DEFAULT 1,
      sort        INTEGER NOT NULL DEFAULT 0,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS members (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name    TEXT NOT NULL,
      role         TEXT,              -- e.g. Member, Deacon, Worship Team
      email        TEXT,
      phone        TEXT,
      address      TEXT,
      birthdate    TEXT,              -- ISO 'YYYY-MM-DD'
      joined_date  TEXT,              -- ISO 'YYYY-MM-DD'
      notes        TEXT,
      status       TEXT NOT NULL DEFAULT 'approved',  -- pending | approved | rejected
      active       INTEGER NOT NULL DEFAULT 1,
      created_at   TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS prayer_requests (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT,              -- optional; blank = anonymous
      email       TEXT,
      phone       TEXT,
      request     TEXT NOT NULL,
      status      TEXT NOT NULL DEFAULT 'new',  -- new | prayed | archived
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Lightweight migrations for databases created before a column existed.
  ensureColumn(db, "members", "status", "status TEXT NOT NULL DEFAULT 'approved'");

  return db;
}

function ensureColumn(
  db: Database.Database,
  table: string,
  column: string,
  ddl: string,
): void {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all() as {
    name: string;
  }[];
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
  }
}

export const db: Database.Database =
  globalThis.__churchDb ?? (globalThis.__churchDb = createConnection());
