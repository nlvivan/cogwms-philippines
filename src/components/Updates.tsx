import { site } from "@/lib/site";
import { listPosts } from "@/lib/content";

/**
 * Latest News — rendered from posts managed in the admin panel (/admin/posts).
 */
export default async function Updates() {
  const updates = await listPosts({ onlyPublished: true });

  return (
    <section id="news">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="eyebrow">From Our Family</span>
            <h2 className="mt-4 font-heading text-3xl font-600 leading-tight text-navy sm:text-4xl">
              Latest news
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-fg/80">
              A glimpse of our life together — worship, fellowship, and standing
              with one another. Follow along on Facebook for more.
            </p>
          </div>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] text-navy underline-offset-4 hover:underline"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1z" />
            </svg>
            See all on Facebook →
          </a>
        </div>

        {updates.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center text-muted">
            More updates coming soon.
          </p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {updates.map((u) => (
              <article
                key={u.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-card"
              >
                <div className="flex items-center justify-between gap-4">
                  {u.date_label && (
                    <span className="font-display text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                      {u.date_label}
                    </span>
                  )}
                  {u.verse && (
                    <span className="ml-auto rounded-full bg-gold/15 px-3 py-1 font-display text-[0.68rem] uppercase tracking-[0.12em] text-gold-ink">
                      {u.verse}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-heading text-2xl font-600 leading-snug text-navy">
                  {u.title}
                </h3>
                <p className="mt-3 flex-1 whitespace-pre-line leading-relaxed text-fg/80">
                  {u.body}
                </p>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-display text-[0.72rem] uppercase tracking-[0.12em] text-navy-soft hover:text-navy"
                >
                  View on Facebook
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
