export default function CTA() {
  return (
    <section className="mx-auto max-w-content px-5 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-navy-deep px-6 py-16 text-center text-white sm:px-10 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(600px 300px at 50% -20%, rgba(193,154,62,0.28), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <span className="eyebrow justify-center !text-gold-soft">
            Come and See
          </span>
          <h2 className="mt-4 font-heading text-3xl font-600 leading-tight sm:text-4xl md:text-5xl">
            There is a place for you at the table
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            No matter where you come from or what you carry, you are welcome
            here. Join us this Sabbath and discover the family of God.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#visit"
              className="rounded-full bg-gold px-8 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-navy-deep shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Plan Your Visit
            </a>
            <a
              href="#beliefs"
              className="rounded-full border border-white/30 px-8 py-3.5 font-display text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-gold-soft hover:text-gold-soft"
            >
              Request a Bible Study
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
