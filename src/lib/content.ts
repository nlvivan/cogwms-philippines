import "server-only";
import { getDb } from "./db";
import type { InValue } from "@libsql/client";

/* ------------------------------- Types -------------------------------- */

export type Post = {
  id: number;
  title: string;
  body: string;
  verse: string | null;
  date_label: string | null;
  published: number;
  sort: number;
  created_at: string;
};

export type EventRow = {
  id: number;
  title: string;
  event_date: string;
  time_label: string | null;
  place: string | null;
  published: number;
  created_at: string;
};

export type Announcement = {
  id: number;
  tag: string;
  text: string;
  published: number;
  sort: number;
  created_at: string;
};

export type PostInput = {
  title: string;
  body: string;
  verse?: string | null;
  date_label?: string | null;
  published?: boolean;
};

export type EventInput = {
  title: string;
  event_date: string;
  time_label?: string | null;
  place?: string | null;
  published?: boolean;
};

export type AnnouncementInput = {
  tag: string;
  text: string;
  published?: boolean;
};

export type MemberStatus = "pending" | "approved" | "rejected";

export type Member = {
  id: number;
  full_name: string;
  role: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  birthdate: string | null;
  joined_date: string | null;
  notes: string | null;
  status: MemberStatus;
  active: number;
  created_at: string;
};

export type MemberInput = {
  full_name: string;
  role?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  birthdate?: string | null;
  joined_date?: string | null;
  notes?: string | null;
  active?: boolean;
};

export type RegistrationInput = {
  full_name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  notes?: string | null;
};

export type PrayerStatus = "new" | "prayed" | "archived";

export type PrayerRequest = {
  id: number;
  name: string | null;
  email: string | null;
  phone: string | null;
  request: string;
  status: PrayerStatus;
  created_at: string;
};

export type PrayerInput = {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  request: string;
};

/* ------------------------------ Helpers ------------------------------- */

const bool = (v: boolean | undefined, dflt = true): number =>
  (v ?? dflt) ? 1 : 0;

const nn = (v: string | null | undefined): string | null => v || null;

async function all<T>(sql: string, args: InValue[] = []): Promise<T[]> {
  const db = await getDb();
  const rs = await db.execute({ sql, args });
  return rs.rows as unknown as T[];
}

async function one<T>(sql: string, args: InValue[] = []): Promise<T | undefined> {
  const rows = await all<T>(sql, args);
  return rows[0];
}

async function run(sql: string, args: InValue[] = []): Promise<number> {
  const db = await getDb();
  const rs = await db.execute({ sql, args });
  return Number(rs.lastInsertRowid ?? 0);
}

async function count(table: string, where = ""): Promise<number> {
  const row = await one<{ c: number }>(
    `SELECT COUNT(*) AS c FROM ${table} ${where}`,
  );
  return row?.c ?? 0;
}

/* ------------------------------- Posts -------------------------------- */

export function listPosts(opts: { onlyPublished?: boolean } = {}): Promise<Post[]> {
  const where = opts.onlyPublished ? "WHERE published = 1" : "";
  return all<Post>(
    `SELECT * FROM posts ${where} ORDER BY sort ASC, datetime(created_at) DESC, id DESC`,
  );
}

export function getPost(id: number): Promise<Post | undefined> {
  return one<Post>("SELECT * FROM posts WHERE id = ?", [id]);
}

export function createPost(input: PostInput): Promise<number> {
  return run(
    `INSERT INTO posts (title, body, verse, date_label, published)
     VALUES (?, ?, ?, ?, ?)`,
    [input.title, input.body, nn(input.verse), nn(input.date_label), bool(input.published)],
  );
}

export async function updatePost(id: number, input: PostInput): Promise<void> {
  await run(
    `UPDATE posts SET title = ?, body = ?, verse = ?, date_label = ?, published = ?
     WHERE id = ?`,
    [input.title, input.body, nn(input.verse), nn(input.date_label), bool(input.published), id],
  );
}

export async function deletePost(id: number): Promise<void> {
  await run("DELETE FROM posts WHERE id = ?", [id]);
}

/* ------------------------------- Events ------------------------------- */

export function listEvents(opts: { onlyPublished?: boolean } = {}): Promise<EventRow[]> {
  const where = opts.onlyPublished ? "WHERE published = 1" : "";
  return all<EventRow>(
    `SELECT * FROM events ${where} ORDER BY date(event_date) ASC, id ASC`,
  );
}

export function listUpcomingEvents(limit = 6): Promise<EventRow[]> {
  return all<EventRow>(
    `SELECT * FROM events
      WHERE published = 1 AND date(event_date) >= date('now','localtime')
      ORDER BY date(event_date) ASC
      LIMIT ?`,
    [limit],
  );
}

export function getEvent(id: number): Promise<EventRow | undefined> {
  return one<EventRow>("SELECT * FROM events WHERE id = ?", [id]);
}

export function createEvent(input: EventInput): Promise<number> {
  return run(
    `INSERT INTO events (title, event_date, time_label, place, published)
     VALUES (?, ?, ?, ?, ?)`,
    [input.title, input.event_date, nn(input.time_label), nn(input.place), bool(input.published)],
  );
}

export async function updateEvent(id: number, input: EventInput): Promise<void> {
  await run(
    `UPDATE events SET title = ?, event_date = ?, time_label = ?, place = ?, published = ?
     WHERE id = ?`,
    [input.title, input.event_date, nn(input.time_label), nn(input.place), bool(input.published), id],
  );
}

export async function deleteEvent(id: number): Promise<void> {
  await run("DELETE FROM events WHERE id = ?", [id]);
}

/* --------------------------- Announcements ---------------------------- */

export function listAnnouncements(
  opts: { onlyPublished?: boolean } = {},
): Promise<Announcement[]> {
  const where = opts.onlyPublished ? "WHERE published = 1" : "";
  return all<Announcement>(
    `SELECT * FROM announcements ${where} ORDER BY sort ASC, id ASC`,
  );
}

export function getAnnouncement(id: number): Promise<Announcement | undefined> {
  return one<Announcement>("SELECT * FROM announcements WHERE id = ?", [id]);
}

export function createAnnouncement(input: AnnouncementInput): Promise<number> {
  return run(
    `INSERT INTO announcements (tag, text, published) VALUES (?, ?, ?)`,
    [input.tag, input.text, bool(input.published)],
  );
}

export async function updateAnnouncement(
  id: number,
  input: AnnouncementInput,
): Promise<void> {
  await run(
    `UPDATE announcements SET tag = ?, text = ?, published = ? WHERE id = ?`,
    [input.tag, input.text, bool(input.published), id],
  );
}

export async function deleteAnnouncement(id: number): Promise<void> {
  await run("DELETE FROM announcements WHERE id = ?", [id]);
}

/* ------------------------------ Members ------------------------------- */

export function listMembers(
  opts: { search?: string; status?: MemberStatus } = {},
): Promise<Member[]> {
  const where: string[] = [];
  const args: InValue[] = [];

  if (opts.status) {
    where.push("status = ?");
    args.push(opts.status);
  }
  const q = (opts.search ?? "").trim();
  if (q) {
    where.push("(full_name LIKE ? OR role LIKE ? OR email LIKE ? OR phone LIKE ?)");
    const like = `%${q}%`;
    args.push(like, like, like, like);
  }

  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  return all<Member>(
    `SELECT * FROM members ${clause}
      ORDER BY (status = 'pending') DESC, active DESC, full_name COLLATE NOCASE ASC`,
    args,
  );
}

export function countPendingMembers(): Promise<number> {
  return count("members", "WHERE status = 'pending'");
}

export function getMember(id: number): Promise<Member | undefined> {
  return one<Member>("SELECT * FROM members WHERE id = ?", [id]);
}

export function createMember(input: MemberInput): Promise<number> {
  return run(
    `INSERT INTO members
       (full_name, role, email, phone, address, birthdate, joined_date, notes, active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.full_name,
      nn(input.role),
      nn(input.email),
      nn(input.phone),
      nn(input.address),
      nn(input.birthdate),
      nn(input.joined_date),
      nn(input.notes),
      bool(input.active),
    ],
  );
}

export async function updateMember(id: number, input: MemberInput): Promise<void> {
  await run(
    `UPDATE members
       SET full_name = ?, role = ?, email = ?, phone = ?, address = ?,
           birthdate = ?, joined_date = ?, notes = ?, active = ?
     WHERE id = ?`,
    [
      input.full_name,
      nn(input.role),
      nn(input.email),
      nn(input.phone),
      nn(input.address),
      nn(input.birthdate),
      nn(input.joined_date),
      nn(input.notes),
      bool(input.active),
      id,
    ],
  );
}

export async function deleteMember(id: number): Promise<void> {
  await run("DELETE FROM members WHERE id = ?", [id]);
}

export function registerMember(input: RegistrationInput): Promise<number> {
  return run(
    `INSERT INTO members (full_name, email, phone, address, notes, status, active)
     VALUES (?, ?, ?, ?, ?, 'pending', 0)`,
    [input.full_name, nn(input.email), nn(input.phone), nn(input.address), nn(input.notes)],
  );
}

export async function approveMember(id: number): Promise<void> {
  await run(
    `UPDATE members
       SET status = 'approved', active = 1,
           joined_date = COALESCE(joined_date, date('now','localtime'))
     WHERE id = ?`,
    [id],
  );
}

export async function rejectMember(id: number): Promise<void> {
  await run("UPDATE members SET status = 'rejected', active = 0 WHERE id = ?", [id]);
}

/* -------------------------- Prayer requests --------------------------- */

export function listPrayerRequests(
  opts: { status?: PrayerStatus } = {},
): Promise<PrayerRequest[]> {
  if (opts.status) {
    return all<PrayerRequest>(
      `SELECT * FROM prayer_requests WHERE status = ?
        ORDER BY datetime(created_at) DESC, id DESC`,
      [opts.status],
    );
  }
  return all<PrayerRequest>(
    `SELECT * FROM prayer_requests
      ORDER BY (status = 'new') DESC, datetime(created_at) DESC, id DESC`,
  );
}

export function getPrayerRequest(id: number): Promise<PrayerRequest | undefined> {
  return one<PrayerRequest>("SELECT * FROM prayer_requests WHERE id = ?", [id]);
}

export function createPrayerRequest(input: PrayerInput): Promise<number> {
  return run(
    `INSERT INTO prayer_requests (name, email, phone, request) VALUES (?, ?, ?, ?)`,
    [nn(input.name), nn(input.email), nn(input.phone), input.request],
  );
}

export async function setPrayerStatus(id: number, status: PrayerStatus): Promise<void> {
  await run("UPDATE prayer_requests SET status = ? WHERE id = ?", [status, id]);
}

export async function deletePrayerRequest(id: number): Promise<void> {
  await run("DELETE FROM prayer_requests WHERE id = ?", [id]);
}

export function countNewPrayers(): Promise<number> {
  return count("prayer_requests", "WHERE status = 'new'");
}

/* ------------------------------ Counts -------------------------------- */

export async function counts() {
  const [posts, events, announcements, members, prayers] = await Promise.all([
    count("posts"),
    count("events"),
    count("announcements"),
    count("members"),
    count("prayer_requests"),
  ]);
  return { posts, events, announcements, members, prayers };
}
