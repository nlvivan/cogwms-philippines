import "server-only";
import { db } from "./db";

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
  event_date: string; // YYYY-MM-DD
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

const bool = (v: boolean | undefined, dflt = true) =>
  (v ?? dflt) ? 1 : 0;

/* ------------------------------- Posts -------------------------------- */

export function listPosts(opts: { onlyPublished?: boolean } = {}): Post[] {
  const where = opts.onlyPublished ? "WHERE published = 1" : "";
  return db
    .prepare(
      `SELECT * FROM posts ${where} ORDER BY sort ASC, datetime(created_at) DESC, id DESC`,
    )
    .all() as Post[];
}

export function getPost(id: number): Post | undefined {
  return db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as
    | Post
    | undefined;
}

export function createPost(input: PostInput): number {
  const info = db
    .prepare(
      `INSERT INTO posts (title, body, verse, date_label, published)
       VALUES (@title, @body, @verse, @date_label, @published)`,
    )
    .run({
      title: input.title,
      body: input.body,
      verse: input.verse || null,
      date_label: input.date_label || null,
      published: bool(input.published),
    });
  return Number(info.lastInsertRowid);
}

export function updatePost(id: number, input: PostInput): void {
  db.prepare(
    `UPDATE posts
       SET title = @title, body = @body, verse = @verse,
           date_label = @date_label, published = @published
     WHERE id = @id`,
  ).run({
    id,
    title: input.title,
    body: input.body,
    verse: input.verse || null,
    date_label: input.date_label || null,
    published: bool(input.published),
  });
}

export function deletePost(id: number): void {
  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
}

/* ------------------------------- Events ------------------------------- */

export function listEvents(opts: { onlyPublished?: boolean } = {}): EventRow[] {
  const where = opts.onlyPublished ? "WHERE published = 1" : "";
  return db
    .prepare(`SELECT * FROM events ${where} ORDER BY date(event_date) ASC, id ASC`)
    .all() as EventRow[];
}

/** Published events today or later, for the public site. */
export function listUpcomingEvents(limit = 6): EventRow[] {
  return db
    .prepare(
      `SELECT * FROM events
        WHERE published = 1 AND date(event_date) >= date('now','localtime')
        ORDER BY date(event_date) ASC
        LIMIT ?`,
    )
    .all(limit) as EventRow[];
}

export function getEvent(id: number): EventRow | undefined {
  return db.prepare("SELECT * FROM events WHERE id = ?").get(id) as
    | EventRow
    | undefined;
}

export function createEvent(input: EventInput): number {
  const info = db
    .prepare(
      `INSERT INTO events (title, event_date, time_label, place, published)
       VALUES (@title, @event_date, @time_label, @place, @published)`,
    )
    .run({
      title: input.title,
      event_date: input.event_date,
      time_label: input.time_label || null,
      place: input.place || null,
      published: bool(input.published),
    });
  return Number(info.lastInsertRowid);
}

export function updateEvent(id: number, input: EventInput): void {
  db.prepare(
    `UPDATE events
       SET title = @title, event_date = @event_date, time_label = @time_label,
           place = @place, published = @published
     WHERE id = @id`,
  ).run({
    id,
    title: input.title,
    event_date: input.event_date,
    time_label: input.time_label || null,
    place: input.place || null,
    published: bool(input.published),
  });
}

export function deleteEvent(id: number): void {
  db.prepare("DELETE FROM events WHERE id = ?").run(id);
}

/* --------------------------- Announcements ---------------------------- */

export function listAnnouncements(
  opts: { onlyPublished?: boolean } = {},
): Announcement[] {
  const where = opts.onlyPublished ? "WHERE published = 1" : "";
  return db
    .prepare(
      `SELECT * FROM announcements ${where} ORDER BY sort ASC, id ASC`,
    )
    .all() as Announcement[];
}

export function getAnnouncement(id: number): Announcement | undefined {
  return db.prepare("SELECT * FROM announcements WHERE id = ?").get(id) as
    | Announcement
    | undefined;
}

export function createAnnouncement(input: AnnouncementInput): number {
  const info = db
    .prepare(
      `INSERT INTO announcements (tag, text, published)
       VALUES (@tag, @text, @published)`,
    )
    .run({
      tag: input.tag,
      text: input.text,
      published: bool(input.published),
    });
  return Number(info.lastInsertRowid);
}

export function updateAnnouncement(id: number, input: AnnouncementInput): void {
  db.prepare(
    `UPDATE announcements
       SET tag = @tag, text = @text, published = @published
     WHERE id = @id`,
  ).run({
    id,
    tag: input.tag,
    text: input.text,
    published: bool(input.published),
  });
}

export function deleteAnnouncement(id: number): void {
  db.prepare("DELETE FROM announcements WHERE id = ?").run(id);
}

/* ------------------------------ Members ------------------------------- */

export function listMembers(
  opts: { search?: string; status?: MemberStatus } = {},
): Member[] {
  const where: string[] = [];
  const params: unknown[] = [];

  if (opts.status) {
    where.push("status = ?");
    params.push(opts.status);
  }
  const q = (opts.search ?? "").trim();
  if (q) {
    where.push("(full_name LIKE ? OR role LIKE ? OR email LIKE ? OR phone LIKE ?)");
    const like = `%${q}%`;
    params.push(like, like, like, like);
  }

  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  return db
    .prepare(
      `SELECT * FROM members ${clause}
        ORDER BY (status = 'pending') DESC, active DESC, full_name COLLATE NOCASE ASC`,
    )
    .all(...params) as Member[];
}

export function countPendingMembers(): number {
  return (
    db
      .prepare("SELECT COUNT(*) AS c FROM members WHERE status = 'pending'")
      .get() as { c: number }
  ).c;
}

/** Public sign-up — always lands as a pending, inactive member for review. */
export function registerMember(input: RegistrationInput): number {
  const info = db
    .prepare(
      `INSERT INTO members (full_name, email, phone, address, notes, status, active)
       VALUES (@full_name, @email, @phone, @address, @notes, 'pending', 0)`,
    )
    .run({
      full_name: input.full_name,
      email: input.email || null,
      phone: input.phone || null,
      address: input.address || null,
      notes: input.notes || null,
    });
  return Number(info.lastInsertRowid);
}

export function approveMember(id: number): void {
  db.prepare(
    `UPDATE members
       SET status = 'approved', active = 1,
           joined_date = COALESCE(joined_date, date('now','localtime'))
     WHERE id = ?`,
  ).run(id);
}

export function rejectMember(id: number): void {
  db.prepare(
    "UPDATE members SET status = 'rejected', active = 0 WHERE id = ?",
  ).run(id);
}

export function getMember(id: number): Member | undefined {
  return db.prepare("SELECT * FROM members WHERE id = ?").get(id) as
    | Member
    | undefined;
}

export function createMember(input: MemberInput): number {
  const info = db
    .prepare(
      `INSERT INTO members
         (full_name, role, email, phone, address, birthdate, joined_date, notes, active)
       VALUES
         (@full_name, @role, @email, @phone, @address, @birthdate, @joined_date, @notes, @active)`,
    )
    .run(memberParams(input));
  return Number(info.lastInsertRowid);
}

export function updateMember(id: number, input: MemberInput): void {
  db.prepare(
    `UPDATE members
       SET full_name = @full_name, role = @role, email = @email, phone = @phone,
           address = @address, birthdate = @birthdate, joined_date = @joined_date,
           notes = @notes, active = @active
     WHERE id = @id`,
  ).run({ id, ...memberParams(input) });
}

export function deleteMember(id: number): void {
  db.prepare("DELETE FROM members WHERE id = ?").run(id);
}

function memberParams(input: MemberInput) {
  return {
    full_name: input.full_name,
    role: input.role || null,
    email: input.email || null,
    phone: input.phone || null,
    address: input.address || null,
    birthdate: input.birthdate || null,
    joined_date: input.joined_date || null,
    notes: input.notes || null,
    active: bool(input.active),
  };
}

/* -------------------------- Prayer requests --------------------------- */

export function listPrayerRequests(
  opts: { status?: PrayerStatus } = {},
): PrayerRequest[] {
  if (opts.status) {
    return db
      .prepare(
        `SELECT * FROM prayer_requests WHERE status = ?
          ORDER BY datetime(created_at) DESC, id DESC`,
      )
      .all(opts.status) as PrayerRequest[];
  }
  return db
    .prepare(
      `SELECT * FROM prayer_requests
        ORDER BY (status = 'new') DESC, datetime(created_at) DESC, id DESC`,
    )
    .all() as PrayerRequest[];
}

export function getPrayerRequest(id: number): PrayerRequest | undefined {
  return db.prepare("SELECT * FROM prayer_requests WHERE id = ?").get(id) as
    | PrayerRequest
    | undefined;
}

export function createPrayerRequest(input: PrayerInput): number {
  const info = db
    .prepare(
      `INSERT INTO prayer_requests (name, email, phone, request)
       VALUES (@name, @email, @phone, @request)`,
    )
    .run({
      name: input.name || null,
      email: input.email || null,
      phone: input.phone || null,
      request: input.request,
    });
  return Number(info.lastInsertRowid);
}

export function setPrayerStatus(id: number, status: PrayerStatus): void {
  db.prepare("UPDATE prayer_requests SET status = ? WHERE id = ?").run(
    status,
    id,
  );
}

export function deletePrayerRequest(id: number): void {
  db.prepare("DELETE FROM prayer_requests WHERE id = ?").run(id);
}

export function countNewPrayers(): number {
  return (
    db
      .prepare("SELECT COUNT(*) AS c FROM prayer_requests WHERE status = 'new'")
      .get() as { c: number }
  ).c;
}

/* ------------------------------ Counts -------------------------------- */

export function counts() {
  const one = (t: string) =>
    (db.prepare(`SELECT COUNT(*) AS c FROM ${t}`).get() as { c: number }).c;
  return {
    posts: one("posts"),
    events: one("events"),
    announcements: one("announcements"),
    members: one("members"),
    prayers: one("prayer_requests"),
  };
}
