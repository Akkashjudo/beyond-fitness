import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The Beyond Limit monogram.
 *
 * Rendered as a CSS mask filled with `currentColor` rather than as an <img>:
 * the mark then inherits and smoothly transitions its colour with the text
 * beside it (pink in the header, chalk inside a pink button), from one asset,
 * with no swap flicker. The mask is cut straight from the supplied logo —
 * the glyph is never redrawn, recoloured in place, or re-proportioned.
 *
 * `mark.png` is padded to a square, so every consumer can size it with a
 * single `size-*` and trust the optical centre.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block bg-current", className)}
      style={{
        maskImage: "url(/media/mark.png)",
        WebkitMaskImage: "url(/media/mark.png)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

/**
 * Monogram + horizontal wordmark, for the header and mobile menu.
 *
 * The supplied logo is a stacked lockup — far too tall for a 72px header bar —
 * so the header uses the mark with the wordmark typeset beside it, matching
 * the lockup's own letterforms (heavy geometric caps, widely tracked
 * secondary line). The true stacked lockup is used at full size in the footer.
 *
 * Read as text the three stacked words concatenate to "BeyondLimita doc run
 * gym", which can never match a containing link's accessible name. So the
 * visual lockup is hidden from assistive tech and one clean label is exposed.
 */
export function Wordmark({
  className,
  markClassName,
  label = "Beyond Limit — a doc run gym",
}: {
  className?: string;
  markClassName?: string;
  label?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="sr-only">{label}</span>
      <LogoMark className={cn("size-9 shrink-0", markClassName)} />
      <span aria-hidden className="flex flex-col leading-none">
        <span className="structural text-[1.0625rem] leading-none font-bold">
          BEYOND
        </span>
        <span className="mt-[0.3rem] font-mono text-[0.5rem] leading-none font-medium tracking-[0.42em] opacity-70">
          LIMIT
        </span>
      </span>
    </span>
  );
}

/**
 * The supplied stacked lockup, unmodified, at its native proportions.
 * Used where there is vertical room to show the logo as drawn — the footer
 * and the 404 page.
 */
export function LogoLockup({
  className,
  width = 232,
  priority = false,
}: {
  className?: string;
  width?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/media/logo-lockup.png"
      alt="Beyond Limit — a doc run gym"
      width={width}
      // Native lockup is 1024 × 931.
      height={Math.round((width * 931) / 1024)}
      priority={priority}
      className={cn("h-auto", className)}
    />
  );
}
