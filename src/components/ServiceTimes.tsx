// NOTE: update these to your church's real schedule.
const services = [
  {
    day: "Sunday",
    name: "Worship Service",
    time: "9:00 AM",
    note: "Our main gathering for worship, prayer, and the preaching of the Word.",
  },
  {
    day: "Wednesday",
    name: "Prayer & Praise",
    time: "7:00 PM",
    note: "A midweek evening of worship, prayer, and Bible study.",
  },
  {
    day: "Anytime",
    name: "Bible Study",
    time: "By appointment",
    note: "A free, friendly study of the Scriptures — one-on-one or in a group.",
  },
];

export default function ServiceTimes() {
  return (
    <section id="services" className="mx-auto max-w-content px-5 py-20 sm:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="eyebrow">Gather With Us</span>
          <h2 className="mt-4 font-heading text-3xl font-600 leading-tight text-navy sm:text-4xl">
            Service times
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/85">
            Come as you are. There is no dress code and no cost — only a warm
            welcome and an open seat. If it is your first time, arrive a few
            minutes early and someone from our family will be glad to greet you.
          </p>
          <a
            href="#visit"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-deep px-6 py-3 font-display text-xs uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5"
          >
            Get Directions
            <svg
              width="16"
              height="16"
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
        </div>

        <ul className="flex flex-col gap-4">
          {services.map((s) => (
            <li
              key={s.name}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex items-center gap-5">
                <span className="grid h-16 w-16 flex-none place-items-center rounded-xl bg-gold/15 text-center font-display text-[0.62rem] uppercase leading-tight tracking-[0.1em] text-gold-ink">
                  {s.day}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-600 text-navy">
                    {s.name}
                  </h3>
                  <p className="text-[0.98rem] leading-snug text-muted">
                    {s.note}
                  </p>
                </div>
              </div>
              <span className="font-heading text-lg font-600 text-navy-soft">
                {s.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
