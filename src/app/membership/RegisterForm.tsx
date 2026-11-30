"use client";

import { useActionState } from "react";
import { registerMemberAction } from "./actions";

const inputCls =
  "w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-navy-soft";

export default function RegisterForm() {
  const [state, action, pending] = useActionState(registerMemberAction, undefined);

  if (state?.ok) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-gold/40 bg-gold/10 p-8 text-center"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold/20">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--gold-ink)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        <h3 className="mt-4 font-heading text-2xl text-navy">
          Thank you for reaching out!
        </h3>
        <p className="mx-auto mt-2 max-w-md leading-relaxed text-fg/80">
          We&apos;ve received your details. A church leader will review your
          request and get in touch with you soon. God bless you!
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute left-[-9999px]" style={{ display: "none" }}>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="full_name" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
          Full name <span className="text-gold-ink">*</span>
        </label>
        <input id="full_name" name="full_name" type="text" required autoComplete="name" className={inputCls} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputCls} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
        </div>
      </div>

      <p className="text-sm text-muted">Please share at least an email or phone so we can reach you.</p>

      <div>
        <label htmlFor="address" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
          Address <span className="text-muted">(optional)</span>
        </label>
        <input id="address" name="address" type="text" autoComplete="street-address" className={inputCls} />
      </div>

      <div>
        <label htmlFor="notes" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
          Anything you&apos;d like us to know? <span className="text-muted">(optional)</span>
        </label>
        <textarea id="notes" name="notes" rows={4} className={inputCls} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-gold px-6 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-navy-deep shadow-card transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Submit Registration"}
      </button>
    </form>
  );
}
