import { site } from "@/lib/site";
import { listUpcomingEvents, listAnnouncements } from "@/lib/content";

/**
 * Announcements & Upcoming Events — managed in the admin panel
 * (/admin/events and /admin/announcements).
 */
function badge(iso: string): { month: string; day: string } {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return { month: "", day: "" };
  return {
    month: d.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    day: String(d.getDate()).padStart(2, "0"),
  };
}

function TagIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    Prayer: <path d="M12 3c2 3 2 5 2 7a2 2 0 0 1-4 0c0-2 0-4 2-7zM8 21c0-3 1.8-4 4-4s4 1 4 4" />,
    Fellowship: (
      <>
        <circle cx="9" cy="8" r="2.6" />
        <circle cx="16" cy="9" r="2.1" />
        <path d="M4 19c0-2.6 2.2-4.5 5-4.5M13 19c.3-2 1.6-3.2 3.3-3.2" />
      </>
    ),
    Serve: <path d="M12 21s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 12c0 4.7-7 9-7 9z" />,
    Visitors: (
      <>
        <path d="M3 11l9-7 9 7" />
        <path d="M5 10v9h14v-9M9 19v-5h6v5" />
      </>
    ),
  };
  // Fallback for custom tags: a simple megaphone/notice icon.
  const fallback = (
    <>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M16 9a4 4 0 0 1 0 6" />
    </>
  );
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name] ?? fallback}
    </svg>
  );
}

export default async function Announcements() {
  const [events, announcements] = await Promise.all([
    listUpcomingEvents(6),
    listAnnouncements({ onlyPublished: true }),
  ]);

  return (
    <section id="events" className="bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Mark Your Calendar</span>
          <h2 className="mt-4 font-heading text-3xl font-600 leading-tight text-navy sm:text-4xl">
            Announcements &amp; upcoming events
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-fg/80">
            Here is what&apos;s happening in our church family. We&apos;d love
            for you to be part of it.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Upcoming events */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.16em] text-gold-ink">
              Upcoming Events
            </h3>
            {events.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-border bg-card/40 p-6 text-muted">
                No upcoming events right now — check back soon.
              </p>
            ) : (
              <ul className="mt-5 flex flex-col gap-4">
                {events.map((e) => {
                  const b = badge(e.event_date);
                  return (
                    <li
                      key={e.id}
                      className="flex items-center gap-5 rounded-2xl border border-border bg-card p-5 shadow-card transition-transform hover:-translate-y-0.5"
                    >
                      <div className="flex h-16 w-16 flex-none flex-col items-center justify-center rounded-xl bg-navy-deep leading-none text-white">
                        <span className="font-display text-[0.62rem] tracking-[0.14em] text-gold-soft">
                          {b.month}
                        </span>
                        <span className="mt-1 font-heading text-2xl font-600">
                          {b.day}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-heading text-xl font-600 leading-snug text-navy">
                          {e.title}
                        </h4>
                        <p className="mt-0.5 text-[0.98rem] text-muted">
                          {e.time_label && (
                            <span className="font-600 text-fg/80">{e.time_label}</span>
                          )}
                          {e.time_label && e.place ? " · " : ""}
                          {e.place}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Announcements */}
          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.16em] text-gold-ink">
              Announcements
            </h3>
            {announcements.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-border bg-card/40 p-6 text-muted">
                No announcements at the moment.
              </p>
            ) : (
              <ul className="mt-5 flex flex-col gap-4">
                {announcements.map((a) => (
                  <li
                    key={a.id}
                    className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card"
                  >
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-navy/8 text-navy">
                      <TagIcon name={a.tag} />
                    </span>
                    <div>
                      <p className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-gold-ink">
                        {a.tag}
                      </p>
                      <p className="mt-1 leading-snug text-fg/80">{a.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-display text-[0.72rem] uppercase tracking-[0.14em] text-navy hover:text-navy-soft"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1z" />
              </svg>
              More on Facebook →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
