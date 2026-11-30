const beliefs = [
  {
    title: "The Holy Bible",
    verse: "Colossians 3:2",
    body: "The Scriptures are the inspired Word of God and our final authority. We set our minds on things above, letting the Word shape all of life.",
    icon: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
        <path d="M12 7v7M9 10h6" />
      </>
    ),
  },
  {
    title: "Jesus Christ, Our Lord",
    verse: "Romans 10:9",
    body: "Jesus is the Son of God, crucified and risen. Salvation is His free gift, received by faith. With all our hearts we exalt His name.",
    icon: <path d="M12 2v7M9 5h6M12 9c-3.5 2-5 4.5-5 8a5 5 0 0 0 10 0c0-3.5-1.5-6-5-8z" />,
  },
  {
    title: "The Holy Spirit",
    verse: "Acts 1:8",
    body: "God pours out His Holy Spirit to comfort, guide, and empower every believer to live a holy life and to be a witness for Christ.",
    icon: (
      <>
        <path d="M12 3c2.5 2.2 4 4.6 4 7a4 4 0 0 1-8 0c0-2.4 1.5-4.8 4-7z" />
        <path d="M12 14v7M9 19h6" />
      </>
    ),
  },
  {
    title: "New Life in Christ",
    verse: "Romans 14:8",
    body: "In Christ we are made new. Whether we live or die, we belong to the Lord — and nothing can separate us from His love.",
    icon: (
      <path d="M4 15c2 0 2 1.5 4 1.5S12 15 14 15s2 1.5 4 1.5M7 10a5 5 0 0 1 10 0M12 3v2" />
    ),
  },
  {
    title: "A Caring Family",
    verse: "Galatians 6:2",
    body: "We bear one another's burdens and so fulfill the law of Christ — praying together, serving together, and standing with every family in need.",
    icon: (
      <path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z" />
    ),
  },
  {
    title: "All for God's Glory",
    verse: "1 Corinthians 10:31",
    body: "Whatever we do — whether we eat or drink — we do it all to the glory of God, offering our everyday lives as worship to Him.",
    icon: (
      <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z" />
    ),
  },
];

export default function Beliefs() {
  return (
    <section id="beliefs" className="bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">What We Believe</span>
          <h2 className="mt-4 font-heading text-3xl font-600 leading-tight text-navy sm:text-4xl">
            Rooted in Christ, grounded in His Word
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-fg/80">
            These convictions shape how we worship and how we live. Each one
            rests on the Scriptures.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b) => (
            <article
              key={b.title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-card transition-transform hover:-translate-y-1"
            >
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-navy/8 text-navy transition-colors group-hover:bg-navy group-hover:text-gold-soft">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {b.icon}
                </svg>
              </span>
              <h3 className="mt-5 font-heading text-2xl font-600 text-navy">
                {b.title}
              </h3>
              <p className="mt-1 font-display text-[0.7rem] uppercase tracking-[0.16em] text-gold-ink">
                {b.verse}
              </p>
              <p className="mt-3 leading-relaxed text-fg/80">{b.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
