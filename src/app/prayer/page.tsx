import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import PrayerForm from "./PrayerForm";

export const metadata = {
  title: "Prayer Request — Church of God, World Mission, Philippines",
  description:
    "Share a prayer request with Church of God, World Mission, Philippines. Our prayer team would be honored to pray with you.",
};

export default function PrayerPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <section className="mx-auto max-w-content px-5 py-16 sm:px-8 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Intro */}
            <div>
              <span className="eyebrow">We&apos;re Here For You</span>
              <h1 className="mt-4 font-heading text-4xl font-600 leading-tight text-navy sm:text-5xl">
                Request prayer
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-fg/85">
                Whatever you are facing, you don&apos;t have to carry it alone.
                Share your request and our prayer team at {site.name}{" "}
                {site.family} will lift it up before the Lord.
              </p>

              <blockquote className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-card">
                <p className="font-heading text-lg italic leading-relaxed text-navy">
                  &ldquo;Do not be anxious about anything, but in every situation,
                  by prayer and petition, with thanksgiving, present your requests
                  to God.&rdquo;
                </p>
                <footer className="mt-3 font-display text-xs uppercase tracking-[0.14em] text-gold-ink">
                  Philippians 4:6
                </footer>
              </blockquote>

              <p className="mt-8 text-muted">
                Your request is kept private and is only seen by our church
                leaders.
              </p>
            </div>

            {/* Form */}
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
              <h2 className="font-heading text-2xl font-600 text-navy">
                Share your request
              </h2>
              <div className="mt-6">
                <PrayerForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
