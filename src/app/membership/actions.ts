"use server";

import { revalidatePath } from "next/cache";
import { registerMember } from "@/lib/content";

type RegState = { error?: string; ok?: boolean } | undefined;

function str(fd: FormData, key: string): string {
  return (fd.get(key) ?? "").toString().trim();
}

export async function registerMemberAction(
  _prev: RegState,
  fd: FormData,
): Promise<RegState> {
  // Honeypot — real users never fill this hidden field.
  if (str(fd, "website")) return { ok: true };

  const full_name = str(fd, "full_name");
  const email = str(fd, "email");
  const phone = str(fd, "phone");
  const address = str(fd, "address");
  const notes = str(fd, "notes");

  if (full_name.length < 2) {
    return { error: "Please enter your full name." };
  }
  if (!email && !phone) {
    return { error: "Please give us at least an email or a phone number so we can reach you." };
  }
  if (full_name.length > 120 || notes.length > 2000) {
    return { error: "That looks too long — please shorten your details." };
  }

  await registerMember({ full_name, email, phone, address, notes });

  // Let the admin's pending count refresh.
  revalidatePath("/admin", "layout");

  return { ok: true };
}
