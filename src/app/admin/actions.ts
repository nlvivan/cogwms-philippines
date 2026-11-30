"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  authenticate,
  startSession,
  endSession,
  requireAdmin,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import { db } from "@/lib/db";
import {
  createPost,
  updatePost,
  deletePost,
  createEvent,
  updateEvent,
  deleteEvent,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  createMember,
  updateMember,
  deleteMember,
  approveMember,
  rejectMember,
  setPrayerStatus,
  deletePrayerRequest,
  type PrayerStatus,
} from "@/lib/content";

type FormState = { error?: string; ok?: boolean } | undefined;

function str(fd: FormData, key: string): string {
  return (fd.get(key) ?? "").toString().trim();
}
function checked(fd: FormData, key: string): boolean {
  return fd.get(key) != null;
}

function refresh() {
  revalidatePath("/"); // public homepage
  revalidatePath("/admin", "layout"); // all admin pages
}

/* ------------------------------- Auth --------------------------------- */

export async function loginAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const username = str(fd, "username");
  const password = str(fd, "password");
  const next = str(fd, "next") || "/admin";

  if (!username || !password) {
    return { error: "Enter your username and password." };
  }

  const admin = await authenticate(username, password);
  if (!admin) {
    return { error: "Incorrect username or password." };
  }

  await startSession(admin.username);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction(): Promise<void> {
  await endSession();
  redirect("/admin/login");
}

export async function changePasswordAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const username = await requireAdmin();
  const current = str(fd, "current");
  const next = str(fd, "next");
  const confirm = str(fd, "confirm");

  if (next.length < 8) {
    return { error: "New password must be at least 8 characters." };
  }
  if (next !== confirm) {
    return { error: "New password and confirmation do not match." };
  }

  const row = db
    .prepare("SELECT password_hash FROM admins WHERE username = ?")
    .get(username) as { password_hash: string } | undefined;
  if (!row || !(await verifyPassword(current, row.password_hash))) {
    return { error: "Your current password is incorrect." };
  }

  const hash = await hashPassword(next);
  db.prepare("UPDATE admins SET password_hash = ? WHERE username = ?").run(
    hash,
    username,
  );
  return { ok: true };
}

/* ------------------------------- Posts -------------------------------- */

export async function savePostAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(str(fd, "id")) || 0;
  const data = {
    title: str(fd, "title"),
    body: str(fd, "body"),
    verse: str(fd, "verse"),
    date_label: str(fd, "date_label"),
    published: checked(fd, "published"),
  };
  if (id) updatePost(id, data);
  else createPost(data);
  refresh();
  redirect("/admin/posts");
}

export async function deletePostAction(fd: FormData): Promise<void> {
  await requireAdmin();
  deletePost(Number(str(fd, "id")));
  refresh();
  redirect("/admin/posts");
}

/* ------------------------------- Events ------------------------------- */

export async function saveEventAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(str(fd, "id")) || 0;
  const data = {
    title: str(fd, "title"),
    event_date: str(fd, "event_date"),
    time_label: str(fd, "time_label"),
    place: str(fd, "place"),
    published: checked(fd, "published"),
  };
  if (id) updateEvent(id, data);
  else createEvent(data);
  refresh();
  redirect("/admin/events");
}

export async function deleteEventAction(fd: FormData): Promise<void> {
  await requireAdmin();
  deleteEvent(Number(str(fd, "id")));
  refresh();
  redirect("/admin/events");
}

/* --------------------------- Announcements ---------------------------- */

export async function saveAnnouncementAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(str(fd, "id")) || 0;
  const data = {
    tag: str(fd, "tag"),
    text: str(fd, "text"),
    published: checked(fd, "published"),
  };
  if (id) updateAnnouncement(id, data);
  else createAnnouncement(data);
  refresh();
  redirect("/admin/announcements");
}

export async function deleteAnnouncementAction(fd: FormData): Promise<void> {
  await requireAdmin();
  deleteAnnouncement(Number(str(fd, "id")));
  refresh();
  redirect("/admin/announcements");
}

/* ------------------------------ Members ------------------------------- */

export async function saveMemberAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(str(fd, "id")) || 0;
  const data = {
    full_name: str(fd, "full_name"),
    role: str(fd, "role"),
    email: str(fd, "email"),
    phone: str(fd, "phone"),
    address: str(fd, "address"),
    birthdate: str(fd, "birthdate"),
    joined_date: str(fd, "joined_date"),
    notes: str(fd, "notes"),
    active: checked(fd, "active"),
  };
  if (id) updateMember(id, data);
  else createMember(data);
  revalidatePath("/admin", "layout");
  redirect("/admin/members");
}

export async function deleteMemberAction(fd: FormData): Promise<void> {
  await requireAdmin();
  deleteMember(Number(str(fd, "id")));
  revalidatePath("/admin", "layout");
  redirect("/admin/members");
}

export async function approveMemberAction(fd: FormData): Promise<void> {
  await requireAdmin();
  approveMember(Number(str(fd, "id")));
  revalidatePath("/admin", "layout");
  redirect("/admin/members");
}

export async function rejectMemberAction(fd: FormData): Promise<void> {
  await requireAdmin();
  rejectMember(Number(str(fd, "id")));
  revalidatePath("/admin", "layout");
  redirect("/admin/members");
}

/* --------------------------- Prayer requests -------------------------- */

const PRAYER_STATUSES: PrayerStatus[] = ["new", "prayed", "archived"];

export async function setPrayerStatusAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(str(fd, "id"));
  const status = str(fd, "status") as PrayerStatus;
  if (PRAYER_STATUSES.includes(status)) {
    setPrayerStatus(id, status);
  }
  revalidatePath("/admin", "layout");
  redirect(str(fd, "redirect") || "/admin/prayer");
}

export async function deletePrayerAction(fd: FormData): Promise<void> {
  await requireAdmin();
  deletePrayerRequest(Number(str(fd, "id")));
  revalidatePath("/admin", "layout");
  redirect("/admin/prayer");
}
