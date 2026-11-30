import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import RegisterForm from "./RegisterForm";

export const metadata = {
  title: "Become a Member — Church of God, World Mission, Philippines",
  description:
    "Register to become a member of Church of God, World Mission, Philippines. Share your details and a church leader will reach out to welcome you.",
};

export default function MembershipPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <section className="mx-auto max-w-content px-5 py-16 sm:px-8 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Intro */}
            <div>
              <span className="eyebrow">Join Our Family</span>
              <h1 className="mt-4 font-heading text-4xl font-600 leading-tight text-navy sm:text-5xl">
                Become a member
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-fg/85">
                We would be honored to welcome you into the family of{" "}
                {site.name} {site.family}. Fill out the short form and one of our
                leaders will reach out personally to pray with you and guide your
                next steps.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Belong to a Christ-centered community that exalts Jesus.",
                  "Grow through worship, the Word, and genuine fellowship.",
                  "Find a place to serve and use your gifts for God's glory.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--gold-ink)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 flex-none"
                      aria-hidden
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className="leading-relaxed text-fg/85">{t}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-muted">
                Prefer to talk first?{" "}
                <Link href="/#visit" className="text-navy underline-offset-4 hover:underline">
                  Plan a visit
                </Link>{" "}
                or message us on{" "}
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy underline-offset-4 hover:underline"
                >
                  Facebook
                </a>
                .
              </p>
            </div>

            {/* Form */}
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
              <h2 className="font-heading text-2xl font-600 text-navy">
                Registration form
              </h2>
              <p className="mt-2 text-muted">
                Your information is kept private and is only seen by our church
                leaders.
              </p>
              <div className="mt-6">
                <RegisterForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
