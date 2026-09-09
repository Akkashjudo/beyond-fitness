import { cn } from "@/lib/utils";

/**
 * The Beyond monogram, rendered as a CSS mask filled with `currentColor`.
 *
 * A mask (rather than two cross-fading <img>s) means the mark inherits and
 * smoothly transitions its colour along with the header text — one asset,
 * no swap flicker, and it stays crisp against both the dark hero and the
 * bone header.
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
 * Monogram + typeset wordmark, used in the header and mobile menu.
 *
 * The two stacked words are decorative: read as text they concatenate to
 * "BeyondFitness", which can never match a containing link's accessible name.
 * So the visual lockup is hidden from assistive tech and a single clean label
 * is exposed instead.
 */
export function Wordmark({
  className,
  markClassName,
  label = "Beyond Fitness",
}: {
  className?: string;
  markClassName?: string;
  label?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="sr-only">{label}</span>
      <LogoMark className={cn("size-8 shrink-0", markClassName)} />
      <span aria-hidden className="flex flex-col leading-none">
        <span className="structural text-[0.9375rem] leading-none">
          Beyond
        </span>
        <span className="eyebrow mt-1 text-[0.5625rem] opacity-60">
          Fitness
        </span>
      </span>
    </span>
  );
}
