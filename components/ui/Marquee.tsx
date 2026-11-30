import { marqueeBrand, marqueeProof } from "@/lib/site";

/**
 * The brand band between the hero and the argument.
 *
 * Two tracks running against each other: the brand phrases at display scale
 * moving left, the verified credibility claims at label scale moving right.
 * The counter-motion is what makes it read as designed rather than as a
 * decorative ticker — and the second row keeps the band carrying information,
 * not just attitude.
 *
 * Pure CSS on duplicated tracks — no JS, no measurement, and it stops under
 * prefers-reduced-motion (handled globally in globals.css). Both rows are
 * aria-hidden; the content they carry is announced once, as plain text.
 */
export function Marquee() {
  const brand = [...marqueeBrand, ...marqueeBrand];
  const proof = [...marqueeProof, ...marqueeProof];

  return (
    <section
      aria-label="Beyond Limit in brief"
      className="relative isolate overflow-hidden border-y border-[color:var(--color-rule-soft)] bg-ink py-9 lg:py-11"
    >
      {/* a single low pink wash so the band separates from the sections
          either side without needing a heavier background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-56 -translate-y-1/2 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(255,26,110,0.16), transparent 70%)",
        }}
      />

      {/* ---- Row 1: brand phrases, display scale, moving left ---------- */}
      <div aria-hidden className="edge-fade overflow-hidden">
        <div className="flex w-max animate-[marquee_42s_linear_infinite] items-center">
          {brand.map((phrase, i) => (
            <span key={`${phrase}-${i}`} className="flex shrink-0 items-center">
              <span className="display text-[clamp(1.5rem,4vw,2.5rem)] text-paper/90">
                {phrase}
              </span>
              <span className="mx-7 inline-block size-2 shrink-0 rotate-45 bg-pink sm:mx-10" />
            </span>
          ))}
        </div>
      </div>

      {/* ---- Row 2: proof points, label scale, moving right ------------ */}
      <div aria-hidden className="edge-fade mt-6 overflow-hidden lg:mt-7">
        <div className="flex w-max animate-[marquee-reverse_54s_linear_infinite] items-center">
          {proof.map((phrase, i) => (
            <span key={`${phrase}-${i}`} className="flex shrink-0 items-center">
              <span className="eyebrow text-dim">{phrase}</span>
              <span className="mx-6 h-px w-10 shrink-0 bg-[color:var(--color-rule)] sm:mx-8 sm:w-16" />
            </span>
          ))}
        </div>
      </div>

      <p className="sr-only">
        Go beyond. Train with purpose. Science-led fitness. Move better. Build
        strength. Beyond Limit. Doctor supervised, evidence-based, personalised
        plans, hybrid coaching, blood-led programming, premium recovery.
      </p>
    </section>
  );
}
