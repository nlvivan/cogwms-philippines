import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Church wordmark using the real "We Exalt You Jesus!" logo
 * (public/brand/logo.png — captured from the church Facebook page).
 * variant "light" = white text (for dark backgrounds);
 * variant "dark"  = theme foreground text (adapts to light/dark mode).
 */
export default function Logo({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const ink = variant === "light" ? "#ffffff" : "var(--fg)";
  const sub = variant === "light" ? "rgba(255,255,255,0.74)" : "var(--muted)";
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-12 w-12 flex-none place-items-center overflow-hidden rounded-full bg-white shadow-card ring-1 ring-black/5">
        <Image
          src="/brand/logo.png"
          alt={`${site.name} ${site.family} logo`}
          width={44}
          height={44}
          className="h-11 w-11 object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[0.95rem] font-600 uppercase tracking-[0.12em]"
          style={{ color: ink }}
        >
          {site.name}
        </span>
        <span
          className="font-heading text-[0.78rem] tracking-[0.04em]"
          style={{ color: sub }}
        >
          {site.family}
        </span>
      </span>
    </span>
  );
}
