// Seed / bootstrap the church database (libSQL / Turso).
//   node scripts/seed.mjs                  -> create admin (if missing) + sample content
//   node scripts/seed.mjs --reset-password -> set a NEW random password for the admin
//
// Targets:
//   - Local: data/church.db (default)
//   - Turso: set TURSO_DATABASE_URL (and TURSO_AUTH_TOKEN) in .env.local or the env
//
// The admin password is RANDOM and shown ONCE. It is stored only as a bcrypt hash.
import { createClient } from "@libsql/client";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

function envValue(key, fallback) {
  try {
    const txt = fs.readFileSync(path.join(ROOT, ".env.local"), "utf8");
    const line = txt.split(/\r?\n/).find((l) => l.startsWith(`${key}=`));
    if (line) return line.slice(key.length + 1).trim();
  } catch {
    /* ignore */
  }
  return process.env[key] ?? fallback;
}

const ADMIN_USERNAME = envValue("ADMIN_USERNAME", "admin");
const DB_URL = envValue("TURSO_DATABASE_URL", "file:data/church.db");
const DB_TOKEN = envValue("TURSO_AUTH_TOKEN", undefined);
const resetPassword = process.argv.includes("--reset-password");

if (DB_URL.startsWith("file:")) {
  fs.mkdirSync(path.resolve(ROOT, path.dirname(DB_URL.slice(5))), {
    recursive: true,
  });
}

const db = createClient({ url: DB_URL, authToken: DB_TOKEN });

console.log(`Seeding database: ${DB_URL.startsWith("file:") ? DB_URL : "Turso (remote)"}`);

await db.batch(
  [
    `CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL, body TEXT NOT NULL, verse TEXT, date_label TEXT,
      published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL, event_date TEXT NOT NULL, time_label TEXT, place TEXT,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tag TEXT NOT NULL, text TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL, role TEXT, email TEXT, phone TEXT, address TEXT,
      birthdate TEXT, joined_date TEXT, notes TEXT,
      status TEXT NOT NULL DEFAULT 'approved',
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS prayer_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT, email TEXT, phone TEXT, request TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
  ],
  "write",
);

function randomPassword() {
  return crypto.randomBytes(12).toString("base64url").slice(0, 16);
}

async function scalar(sql) {
  const rs = await db.execute(sql);
  return rs.rows[0];
}

async function upsertAdmin() {
  const existing = await db.execute({
    sql: "SELECT id FROM admins WHERE username = ?",
    args: [ADMIN_USERNAME],
  });

  if (existing.rows.length && !resetPassword) {
    console.log(`\n✓ Admin "${ADMIN_USERNAME}" already exists — password unchanged.`);
    console.log("  (Run with --reset-password to set a new one.)");
    return;
  }

  const password = randomPassword();
  const hash = bcrypt.hashSync(password, 12);

  if (existing.rows.length) {
    await db.execute({
      sql: "UPDATE admins SET password_hash = ? WHERE username = ?",
      args: [hash, ADMIN_USERNAME],
    });
  } else {
    await db.execute({
      sql: "INSERT INTO admins (username, password_hash) VALUES (?, ?)",
      args: [ADMIN_USERNAME, hash],
    });
  }

  console.log("\n────────────────────────────────────────────");
  console.log("  ADMIN LOGIN  (shown once — save it now)");
  console.log("────────────────────────────────────────────");
  console.log("  URL:       /admin/login");
  console.log(`  Username:  ${ADMIN_USERNAME}`);
  console.log(`  Password:  ${password}`);
  console.log("────────────────────────────────────────────");
  console.log("  You can change the password in Admin → Settings.\n");
}

async function seedContent() {
  if ((await scalar("SELECT COUNT(*) AS c FROM posts")).c === 0) {
    const rows = [
      ["Standing with the Casabuena family",
       "From the first night of the service until the burial, we give our regards to the Lord for Regie Casabuena. Thank you, brothers and sisters, for standing with us.",
       "Romans 14:8", "November 26, 2025", 0],
      ["Thanksgiving with the Feliciano family",
       "The church rejoices and gives thanks for the faithful support shown to the Feliciano family, from the first night through to the burial. Glory to God.",
       "Colossians 3:2", "November 14, 2025", 1],
      ["Coffeelowship after the night service",
       "Bear one another's burdens, and so fulfill the law of Christ. A time of coffee and fellowship together after our second night of service.",
       "Galatians 6:2", "November 2025", 2],
      ["All to the glory of God",
       "Whether we eat or drink, or whatever we do, we do it all to the glory of God — sharing a meal and giving thanks as one family.",
       "1 Corinthians 10:31", "October 2025", 3],
    ];
    for (const r of rows) {
      await db.execute({
        sql: "INSERT INTO posts (title, body, verse, date_label, sort) VALUES (?,?,?,?,?)",
        args: r,
      });
    }
    console.log("✓ Seeded sample posts.");
  }

  if ((await scalar("SELECT COUNT(*) AS c FROM events")).c === 0) {
    const rows = [
      ["Christmas Eve Service", "2026-12-24", "6:00 PM", "Main Sanctuary"],
      ["Watch Night Service", "2026-12-31", "9:00 PM – 12:00 AM", "Welcoming the New Year in prayer"],
      ["First Sunday Worship & Communion", "2027-01-03", "9:00 AM", "All are welcome"],
      ["Water Baptism Service", "2027-01-18", "By registration", "Speak with a church leader to join"],
    ];
    for (const r of rows) {
      await db.execute({
        sql: "INSERT INTO events (title, event_date, time_label, place) VALUES (?,?,?,?)",
        args: r,
      });
    }
    console.log("✓ Seeded sample events.");
  }

  if ((await scalar("SELECT COUNT(*) AS c FROM announcements")).c === 0) {
    const rows = [
      ["Prayer", "Have a prayer request? Share it through our contact form or with any leader — we would be honored to pray with you.", 0],
      ["Fellowship", "Join us for a fellowship meal after the worship service on the first Sunday of every month. Everyone is invited.", 1],
      ["Serve", "Volunteers are needed for the worship, ushering, and cleaning ministries. Let us know if the Lord is leading you to serve.", 2],
      ["Visitors", "New here? Come a few minutes early this Sunday and introduce yourself — we would love to welcome you personally.", 3],
    ];
    for (const r of rows) {
      await db.execute({
        sql: "INSERT INTO announcements (tag, text, sort) VALUES (?,?,?)",
        args: r,
      });
    }
    console.log("✓ Seeded sample announcements.");
  }
}

await upsertAdmin();
await seedContent();
console.log("Done.");
