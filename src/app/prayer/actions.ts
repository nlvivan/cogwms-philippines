"use server";

import { revalidatePath } from "next/cache";
import { createPrayerRequest } from "@/lib/content";

type PrayerState = { error?: string; ok?: boolean } | undefined;

function str(fd: FormData, key: string): string {
  return (fd.get(key) ?? "").toString().trim();
}

export async function submitPrayerAction(
  _prev: PrayerState,
  fd: FormData,
): Promise<PrayerState> {
  // Honeypot — real users never fill this hidden field.
  if (str(fd, "website")) return { ok: true };

  const name = str(fd, "name");
  const email = str(fd, "email");
  const phone = str(fd, "phone");
  const request = str(fd, "request");

  if (request.length < 3) {
    return { error: "Please share your prayer request." };
  }
  if (request.length > 3000 || name.length > 120) {
    return { error: "That looks too long — please shorten it a little." };
  }

  await createPrayerRequest({ name, email, phone, request });

  revalidatePath("/admin", "layout");

  return { ok: true };
}
