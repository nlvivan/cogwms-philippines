/**
 * Visual placeholder for a real photo.
 * Swap this component for a <Image> from "next/image" and point `src`
 * at a file you add in /public (e.g. /public/photos/congregation.jpg).
 */
export default function PhotoPlaceholder({
  label = "Add your photo here",
  className = "",
  rounded = "rounded-2xl",
}: {
  label?: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative flex items-center justify-center overflow-hidden border border-border bg-gradient-to-br from-navy/10 via-navy-soft/10 to-gold/15 ${rounded} ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "16px 16px",
          color: "var(--navy)",
        }}
      />
      <div className="relative flex flex-col items-center gap-2 px-6 text-center">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--navy-soft)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <circle cx="8.5" cy="8.5" r="1.8" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span className="font-display text-xs uppercase tracking-[0.18em] text-navy-soft">
          {label}
        </span>
      </div>
    </div>
  );
}
