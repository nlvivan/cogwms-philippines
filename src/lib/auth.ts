import "server-only";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { getDb } from "./db";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  verifySessionToken,
} from "./session";

type Admin = {
  id: number;
  username: string;
  password_hash: string;
};

const BCRYPT_ROUNDS = 12;

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

export async function verifyPassword(
  plain: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

async function getAdminByUsername(username: string): Promise<Admin | undefined> {
  const db = await getDb();
  const rs = await db.execute({
    sql: "SELECT id, username, password_hash FROM admins WHERE username = ?",
    args: [username],
  });
  return rs.rows[0] as unknown as Admin | undefined;
}

/**
 * Validate credentials. Always runs a bcrypt compare (against a dummy hash
 * when the user is unknown) to avoid leaking which usernames exist via timing.
 */
export async function authenticate(
  username: string,
  password: string,
): Promise<Admin | null> {
  const admin = await getAdminByUsername(username);
  const hash =
    admin?.password_hash ??
    "$2a$12$0000000000000000000000000000000000000000000000000000a"; // dummy
  const ok = await verifyPassword(password, hash);
  return ok && admin ? admin : null;
}

/** Verify a user's current password (used before allowing a change). */
export async function verifyAdminPassword(
  username: string,
  password: string,
): Promise<boolean> {
  const admin = await getAdminByUsername(username);
  if (!admin) return false;
  return verifyPassword(password, admin.password_hash);
}

export async function updateAdminPassword(
  username: string,
  newPassword: string,
): Promise<void> {
  const db = await getDb();
  const hash = await hashPassword(newPassword);
  await db.execute({
    sql: "UPDATE admins SET password_hash = ? WHERE username = ?",
    args: [hash, username],
  });
}

export async function startSession(username: string): Promise<void> {
  const token = await createSessionToken(username);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Returns the signed-in admin's username, or null. */
export async function currentAdmin(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const payload = await verifySessionToken(token);
  const username = payload?.username;
  return typeof username === "string" ? username : null;
}

/** Throws if not authenticated — use at the top of every mutating action. */
export async function requireAdmin(): Promise<string> {
  const username = await currentAdmin();
  if (!username) throw new Error("Not authenticated");
  return username;
}
