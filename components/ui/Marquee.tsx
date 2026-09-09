import { marquee } from "@/lib/site";

/**
 * A thin credibility band between the hero and the argument.
 *
 * Pure CSS animation on a duplicated track — no JS, no measurement, and it
 * pauses under prefers-reduced-motion (handled globally in globals.css).
 */
export function Marquee() {
  const items = [...marquee, ...marquee];

  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-[color:var(--color-rule)] bg-linen py-3.5"
    >
      <div className="flex w-max animate-[marquee_46s_linear_infinite] items-center">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="eyebrow flex shrink-0 items-center text-mute"
          >
            {item}
            <span className="mx-6 inline-block size-[3px] rotate-45 bg-crimson sm:mx-9" />
          </span>
        ))}
      </div>
      {/* Screen readers get the list once, as text, instead of a scrolling loop */}
      <span className="sr-only">
        Doctor supervised, evidence-based, personalised plans, hybrid coaching,
        blood-led programming, premium recovery.
      </span>
    </div>
  );
}
