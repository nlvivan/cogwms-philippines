import Logo from "./Logo";
import { site } from "@/lib/site";

const cols = [
  {
    heading: "Explore",
    links: [
      { href: "#about", label: "About Us" },
      { href: "#beliefs", label: "Our Faith" },
      { href: "#services", label: "Service Times" },
      { href: "#events", label: "Events" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { href: "#visit", label: "Plan a Visit" },
      { href: "#visit", label: "Request a Bible Study" },
      { href: "#visit", label: "Contact Us" },
      { href: "#visit", label: "Volunteer (ASEZ)" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-navy-deep text-white/80">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo variant="light" />
            <p className="mt-5 leading-relaxed text-white/70">
              A Christ-centered family of believers in New Camiling, Carmen,
              Davao del Norte. We exalt Jesus and welcome everyone.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <Social name="facebook" />
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <nav key={c.heading} aria-label={c.heading}>
              <h3 className="font-display text-[0.72rem] uppercase tracking-[0.16em] text-gold-soft">
                {c.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-white/75 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="font-display text-[0.72rem] uppercase tracking-[0.16em] text-gold-soft">
              Gather
            </h3>
            <p className="mt-4 leading-relaxed text-white/75">
              Sunday Worship
              <br />
              9:00 AM
            </p>
            <p className="mt-3 leading-relaxed text-white/75">
              {site.barangay}
              <br />
              {site.city}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-sm text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Church of God — World Mission, Philippines.
          </p>
          <p>Built with love for the family of God.</p>
        </div>
      </div>
    </footer>
  );
}

function Social({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    facebook: <path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1z" />,
    youtube: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
        <path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
      </>
    ),
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  };
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}
