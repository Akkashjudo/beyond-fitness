import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The Beyond Limit monogram.
 *
 * Rendered as a CSS mask filled with `currentColor` rather than as an <img>:
 * the mark then inherits and transitions its colour with the text beside it,
 * from one asset, with no swap flicker. The mask is cut straight from the
 * supplied logo — the glyph is never redrawn, recoloured in place or
 * re-proportioned. Only its alpha is read, so it ships as greyscale+alpha.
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
 * Monogram plus horizontal wordmark, for the header and mobile menu.
 *
 * The supplied logo is a stacked lockup — too tall for a 72px bar — so the
 * header sets the wordmark beside the mark, matching the lockup's own
 * letterforms. The true stacked lockup is used at full size in the footer.
 *
 * The wordmark is deliberately NOT hidden behind an sr-only label. A hidden
 * label plus visible text means a link whose accessible name ("…back to
 * top") does not contain what the user can see ("Beyond Limit") — which
 * breaks voice control, and which axe reports as
 * label-content-name-mismatch. Letting the name be computed from the same
 * text that is on screen makes the two match by construction.
 */
export function Wordmark({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn("size-8 shrink-0 sm:size-9", markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1rem] leading-none font-bold tracking-[-0.01em] uppercase">
          Beyond
        </span>
        <span className="mt-[0.3rem] font-sans text-[0.5rem] leading-none font-semibold tracking-[0.4em] uppercase opacity-70">
          Limit
        </span>
      </span>
    </span>
  );
}

/**
 * The supplied stacked lockup, unmodified, at its native proportions.
 * Used where there is vertical room to show the logo as drawn.
 */
export function LogoLockup({
  className,
  width = 200,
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
      // Native lockup is 640 × 582.
      height={Math.round((width * 582) / 640)}
      priority={priority}
      className={cn("h-auto", className)}
    />
  );
}
