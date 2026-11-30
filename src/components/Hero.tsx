import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      {/* Ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 480px at 12% -10%, rgba(214,61,45,0.28), transparent 60%), radial-gradient(760px 440px at 100% 8%, rgba(79,123,196,0.32), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-content items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="animate-fade-up">
          <span className="eyebrow !text-gold-soft">
            {site.barangay} · {site.city}
          </span>
          <h1 className="mt-5 font-heading text-4xl font-600 leading-[1.08] sm:text-5xl md:text-6xl">
            Church of God
            <span className="mt-1 block font-display text-xl font-400 uppercase tracking-[0.14em] text-white/70 sm:text-2xl">
              {site.family}
            </span>
          </h1>
          <p className="mt-5 font-heading text-2xl italic text-gold-soft sm:text-3xl">
            &ldquo;{site.tagline}&rdquo;
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            We are a Christ-centered, Spirit-filled family of believers in
            New Camiling. We love the Word of God, lift up the name of Jesus, and
            carry one another&apos;s burdens. Wherever you are on your journey,
            there is a seat for you here.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#visit"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-navy-deep shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Plan Your Visit
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-gold-soft hover:text-gold-soft"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1z" />
              </svg>
              Follow on Facebook
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-7">
            <div>
              <dt className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-white/55">
                Worship
              </dt>
              <dd className="mt-1 font-heading text-xl text-gold-soft">
                Weekly
              </dd>
            </div>
            <div>
              <dt className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-white/55">
                Since
              </dt>
              <dd className="mt-1 font-heading text-xl text-gold-soft">
                {site.established}
              </dd>
            </div>
            <div>
              <dt className="font-display text-[0.68rem] uppercase tracking-[0.14em] text-white/55">
                Everyone
              </dt>
              <dd className="mt-1 font-heading text-xl text-gold-soft">
                Welcome
              </dd>
            </div>
          </dl>
        </div>

        {/* Real church logo */}
        <div className="animate-fade-up flex justify-center [animation-delay:120ms]">
          <div className="relative grid aspect-square w-full max-w-md place-items-center rounded-full bg-white/[0.04] p-10 ring-1 ring-white/10">
            <div
              aria-hidden
              className="absolute inset-6 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.10), transparent 70%)",
              }}
            />
            <Image
              src="/brand/logo.png"
              alt={`${site.name} ${site.family} — ${site.tagline}`}
              width={520}
              height={520}
              priority
              className="relative w-4/5 max-w-[340px] drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
