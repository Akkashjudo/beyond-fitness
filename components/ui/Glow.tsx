import { cn } from "@/lib/utils";

/**
 * A single slow pink bloom behind a section.
 *
 * One soft radial, nothing else — no mesh, no second colour, no blur filter
 * (which would cost a compositor layer the size of the section). It exists to
 * stop large black areas reading as flat, and it is deliberately dim enough
 * that you notice the depth rather than the gradient.
 *
 * `bloom` is paused by the global reduced-motion rule, so it settles to a
 * static wash rather than disappearing.
 */
export function Glow({
  className,
  at = "50% 0%",
  size = "70% 55%",
  intensity = 0.14,
  animate = true,
}: {
  className?: string;
  /** Position of the bloom's centre within the section. */
  at?: string;
  /** Radial extent, as `width height`. */
  size?: string;
  intensity?: number;
  animate?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10",
        animate && "bloom",
        className,
      )}
      style={{
        background: `radial-gradient(ellipse ${size} at ${at}, rgba(255,26,110,${intensity}), transparent 70%)`,
      }}
    />
  );
}
