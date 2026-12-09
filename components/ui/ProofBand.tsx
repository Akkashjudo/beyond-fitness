import { proofPoints } from "@/lib/site";

/**
 * A slim credential band between the hero and the argument.
 *
 * This replaces the previous two-row wall of brand slogans. That version was
 * decoration: large type, no information, and phrases ("GO BEYOND", "MOVE
 * BETTER") that any gym could have written. This carries the six things that
 * are actually true of the business, set small enough to read as a credential
 * strip rather than as a headline.
 *
 * Pure CSS on a duplicated track — no JS, no measurement — and the global
 * reduced-motion rule stops it. The list is announced once as plain text.
 */
export function ProofBand() {
  const items = [...proofPoints, ...proofPoints];

  return (
    <section
      aria-label="What Beyond Limit provides"
      className="border-y border-[color:var(--color-rule-soft)] bg-ink py-5"
    >
      <div aria-hidden className="edge-fade overflow-hidden">
        <div className="flex w-max animate-[marquee_58s_linear_infinite] items-center">
          {items.map((item, i) => (
            <span key={`${item}-${i}`} className="flex shrink-0 items-center">
              <span className="label text-ash">{item}</span>
              <span className="mx-7 inline-block size-1 shrink-0 rotate-45 bg-pink sm:mx-10" />
            </span>
          ))}
        </div>
      </div>

      <p className="sr-only">
        Doctor supervised. Diagnostics-led programming. Evidence-informed
        training. Personalised plans. Hybrid coaching. Quarterly review.
      </p>
    </section>
  );
}
