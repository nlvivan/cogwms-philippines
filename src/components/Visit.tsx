"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function Visit() {
  const [sent, setSent] = useState(false);

  return (
    <section id="visit" className="mx-auto max-w-content px-5 py-20 sm:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Info + map */}
        <div>
          <span className="eyebrow">Visit Us</span>
          <h2 className="mt-4 font-heading text-3xl font-600 leading-tight text-navy sm:text-4xl">
            We&apos;d love to meet you
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/85">
            Plan your first visit, or simply drop by this Sunday. Our doors are
            open to everyone.
          </p>

          <dl className="mt-8 space-y-5">
            <div className="flex gap-4">
              <Icon>
                <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.6" />
              </Icon>
              <div>
                <dt className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  Address
                </dt>
                <dd className="font-heading text-lg text-navy">
                  {site.address}
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Icon>
                <path d="M4 5h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 14l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 2 7a2 2 0 0 1 2-2z" />
              </Icon>
              <div>
                <dt className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  Phone
                </dt>
                <dd className="select-all font-heading text-lg text-navy">
                  {site.phone}
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Icon>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </Icon>
              <div>
                <dt className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  Email
                </dt>
                <dd className="select-all font-heading text-lg text-navy">
                  {site.email}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe
              title={`Map to ${site.name} — ${site.family}`}
              src={`https://www.google.com/maps?q=${site.mapLat},${site.mapLng}&z=16&output=embed`}
              className="aspect-[16/9] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 font-display text-[0.72rem] uppercase tracking-[0.14em] text-navy underline-offset-4 hover:underline"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            Open in Google Maps →
          </a>
        </div>

        {/* Contact form */}
        <div className="rounded-2xl border border-border bg-card p-7 shadow-card sm:p-9">
          <h3 className="font-heading text-2xl font-600 text-navy">
            Send us a message
          </h3>
          <p className="mt-2 text-muted">
            Have a question, or want a free Bible study? Leave your details and
            we&apos;ll reach out.
          </p>

          {sent ? (
            <div
              role="status"
              className="mt-6 flex items-center gap-3 rounded-xl border border-gold/40 bg-gold/10 p-5"
            >
              <svg
                width="24"
                height="24"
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
              <p className="font-heading text-lg text-navy">
                Thank you! We&apos;ve received your message and will be in touch
                soon.
              </p>
            </div>
          ) : (
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <Field id="name" label="Full name" type="text" autoComplete="name" />
              <Field
                id="email"
                label="Email address"
                type="email"
                autoComplete="email"
              />
              <Field
                id="phone"
                label="Phone (optional)"
                type="tel"
                required={false}
                autoComplete="tel"
              />
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-heading text-[1.05rem] text-navy"
                >
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-navy-soft"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-gold px-6 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-navy-deep shadow-card transition-transform hover:-translate-y-0.5"
              >
                Send Message
              </button>
              <p className="text-center text-sm text-muted">
                This demo form doesn&apos;t send email yet — connect it to your
                mail service or form backend.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-navy/8 text-navy">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
    </span>
  );
}

function Field({
  id,
  label,
  type,
  required = true,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-heading text-[1.05rem] text-navy"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-navy-soft"
      />
    </div>
  );
}
