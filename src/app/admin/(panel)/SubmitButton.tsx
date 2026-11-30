"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  children,
  pendingText,
  variant = "primary",
}: {
  children: React.ReactNode;
  pendingText?: string;
  variant?: "primary" | "danger";
}) {
  const { pending } = useFormStatus();
  const cls =
    variant === "danger"
      ? "bg-red-600 text-white hover:bg-red-700"
      : "bg-navy-deep text-white hover:opacity-90";
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${cls}`}
    >
      {pending ? pendingText ?? "Saving…" : children}
    </button>
  );
}
