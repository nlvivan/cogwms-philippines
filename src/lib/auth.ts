import "server-only";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { db } from "./db";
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

function getAdminByUsername(username: string): Admin | undefined {
  return db
    .prepare("SELECT id, username, password_hash FROM admins WHERE username = ?")
    .get(username) as Admin | undefined;
}

/**
 * Validate credentials. Always runs a bcrypt compare (against a dummy hash
 * when the user is unknown) to avoid leaking which usernames exist via timing.
 */
export async function authenticate(
  username: string,
  password: string,
): Promise<Admin | null> {
  const admin = getAdminByUsername(username);
  const hash =
    admin?.password_hash ??
    "$2a$12$0000000000000000000000000000000000000000000000000000a"; // dummy
  const ok = await verifyPassword(password, hash);
  return ok && admin ? admin : null;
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
