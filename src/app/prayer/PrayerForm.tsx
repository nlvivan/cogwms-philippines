"use client";

import { useActionState } from "react";
import { submitPrayerAction } from "./actions";

const inputCls =
  "w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-navy-soft";

export default function PrayerForm() {
  const [state, action, pending] = useActionState(submitPrayerAction, undefined);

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
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 3c2 3 2 5 2 7a2 2 0 0 1-4 0c0-2 0-4 2-7zM8 21c0-3 1.8-4 4-4s4 1 4 4" />
          </svg>
        </span>
        <h3 className="mt-4 font-heading text-2xl text-navy">
          We will be praying for you
        </h3>
        <p className="mx-auto mt-2 max-w-md leading-relaxed text-fg/80">
          Thank you for trusting us with this. Our prayer team has received your
          request and will lift it up before the Lord. God bless you.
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

      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px]" style={{ display: "none" }}>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="request" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
          Your prayer request <span className="text-gold-ink">*</span>
        </label>
        <textarea
          id="request"
          name="request"
          rows={5}
          required
          placeholder="Share whatever is on your heart…"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
          Your name <span className="text-muted">(optional)</span>
        </label>
        <input id="name" name="name" type="text" autoComplete="name" className={inputCls} />
        <p className="mt-1 text-sm text-muted">
          You may leave this blank to pray anonymously.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
            Email <span className="text-muted">(optional)</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputCls} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-heading text-[1.05rem] text-navy">
            Phone <span className="text-muted">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
        </div>
      </div>

      <p className="text-sm text-muted">
        Leave your contact if you&apos;d like someone to follow up with you.
      </p>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-gold px-6 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-navy-deep shadow-card transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send Prayer Request"}
      </button>
    </form>
  );
}
