import PhotoPlaceholder from "./PhotoPlaceholder";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-content px-5 py-20 sm:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 grid grid-cols-2 gap-4 lg:order-1">
          <PhotoPlaceholder label="Worship moment" className="aspect-[3/4]" />
          <div className="grid gap-4 pt-10">
            <PhotoPlaceholder label="Fellowship" className="aspect-square" />
            <PhotoPlaceholder label="Volunteers" className="aspect-square" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="eyebrow">Who We Are</span>
          <h2 className="mt-4 font-heading text-3xl font-600 leading-tight text-navy sm:text-4xl">
            One family, gathered around the Word of God
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/85">
            The Church of God World Mission, Philippines is a community of
            believers in New Camiling, Carmen, Davao del Norte, who follow the teaching and
            example of Jesus Christ. We gather to worship, to open the Bible
            together, and to care for one another as true brothers and sisters.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-fg/85">
            You will find heartfelt worship, Christ-centered preaching, and a
            people eager to walk alongside you — whether you have followed the
            Lord for years or are just beginning to ask questions.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                t: "Bible-centered",
                d: "Every teaching is grounded in Scripture, book and verse.",
              },
              {
                t: "A true family",
                d: "We care for one another in prayer, service, and friendship.",
              },
              {
                t: "Open to all",
                d: "Every nation, language, and background is welcome here.",
              },
              {
                t: "Mission-minded",
                d: "Sharing the good news of Jesus Christ with our community.",
              },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-xl border border-border bg-card p-4 shadow-card"
              >
                <h3 className="font-heading text-lg font-600 text-navy">
                  {item.t}
                </h3>
                <p className="mt-1 text-[0.98rem] leading-snug text-muted">
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
