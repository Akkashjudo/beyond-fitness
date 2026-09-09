import Image from "next/image";
import { FadeUp, ImageReveal, Parallax } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * The "why pay more here" argument.
 *
 * Deliberately NOT a numbered process — that job belongs to The Beyond Method
 * further down. This section only has to land one idea: the sequence is
 * inverted compared to every other gym.
 */
const arguments_ = [
  {
    label: "The starting point",
    title: "Most gyms start with a workout.",
    body: "A membership, a floor tour, a generic split. Nothing about it knows whether your thyroid is underactive, your iron is low, or your blood sugar is drifting.",
  },
  {
    label: "The inversion",
    title: "Beyond starts with your bloodwork.",
    body: "Diagnostics come first, read by a practising doctor. Only then does anyone decide what you should be lifting, eating, or recovering from.",
  },
  {
    label: "Why it matters",
    title: "Two people, one goal, two different plans.",
    body: "Identical targets can demand opposite programmes. Training built on your own numbers is the difference between progress you can measure and effort you simply hope is working.",
  },
];

export function Difference() {
  return (
    <section id="difference" className="section-y bg-bone">
      <div className="shell">
        <SectionHeader
          index="01"
          eyebrow="The Difference"
          title={["A gym should understand", "your body before", "it trains it."]}
          lede="Beyond Fitness is a medical lifestyle centre in Nungambakkam — founded and clinically supervised by a practising doctor."
        />

        <div className="mt-14 grid gap-x-12 gap-y-12 lg:mt-20 lg:grid-cols-12">
          {/* Photograph — parallax gives the column a slow counter-drift
              against the text as you scroll past. */}
          <div className="lg:col-span-5">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-linen lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <Parallax distance={26} className="h-full w-full">
                <Image
                  src="/media/dumbbells.jpg"
                  alt="Custom Beyond Doc dumbbells racked on the training floor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="scale-[1.12] object-cover [object-position:52%_45%]"
                />
              </Parallax>
            </ImageReveal>
            <FadeUp className="mt-4 flex items-baseline justify-between gap-4">
              <span className="eyebrow text-faint">Beyond Doc — custom cast</span>
              <span className="eyebrow text-faint">Nungambakkam</span>
            </FadeUp>
          </div>

          {/* Argument */}
          <div className="lg:col-span-6 lg:col-start-7">
            {arguments_.map((item, i) => (
              <FadeUp
                key={item.title}
                delay={i * 0.06}
                className="border-t border-[color:var(--color-rule)] py-8 first:border-t-0 first:pt-0 lg:py-10"
              >
                <p className="eyebrow text-crimson">{item.label}</p>
                <h3 className="display mt-4 max-w-[20ch] text-[length:var(--step-h3)] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-body/90">{item.body}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
