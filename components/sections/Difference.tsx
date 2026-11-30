import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Activity, FlaskConical, Fingerprint } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeUp, ImageReveal, Parallax } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Glow } from "@/components/ui/Glow";

/**
 * The "why pay more here" argument, laid out as a bento.
 *
 * Deliberately NOT a numbered process — that job belongs to The Beyond Method
 * further down. This section only has to land one idea: the sequence is
 * inverted compared to every other gym. So the inversion gets the widest cell
 * and a filled pink marker, while the setup and the consequence flank it.
 *
 * Cell widths vary (4 / 8, then 5 / 7) so the grid has cadence instead of
 * reading as a row of equal tiles — and DOM order still matches reading
 * order, so the argument holds together with styles off.
 *
 * Copy is unchanged from the previous build; only the presentation moved.
 */
type Cell = {
  label: string;
  title: string;
  body: string;
  icon: LucideIcon;
  feature?: boolean;
};

const setup: Cell = {
  label: "The starting point",
  title: "Most gyms start with a workout.",
  body: "A membership, a floor tour, a generic split. Nothing about it knows whether your thyroid is underactive, your iron is low, or your blood sugar is drifting.",
  icon: Activity,
};

const inversion: Cell = {
  label: "The inversion",
  title: "Beyond Limit starts with your bloodwork.",
  body: "Diagnostics come first, read by a practising doctor. Only then does anyone decide what you should be lifting, eating, or recovering from.",
  icon: FlaskConical,
  feature: true,
};

const consequence: Cell = {
  label: "Why it matters",
  title: "Two people, one goal, two different plans.",
  body: "Identical targets can demand opposite programmes. Training built on your own numbers is the difference between progress you can measure and effort you simply hope is working.",
  icon: Fingerprint,
};

function ArgumentCell({ cell }: { cell: Cell }) {
  const Icon = cell.icon;

  return (
    <SpotlightCard className="flex h-full flex-col p-6 lg:p-8">
      <span
        aria-hidden
        className={cn(
          "flex size-10 shrink-0 items-center justify-center",
          cell.feature
            ? "bg-pink text-white"
            : "border border-[color:var(--color-rule)] text-pink",
        )}
      >
        <Icon className="size-[1.125rem]" />
      </span>

      <p className="eyebrow mt-6 text-dim">{cell.label}</p>
      <h3
        className={cn(
          "display mt-3 text-chalk",
          cell.feature
            ? "max-w-[20ch] text-[length:var(--step-h2)]"
            : "max-w-[18ch] text-[length:var(--step-h3)]",
        )}
      >
        {cell.title}
      </h3>
      <p className="mt-4 max-w-[54ch] text-ash">{cell.body}</p>
    </SpotlightCard>
  );
}

export function Difference() {
  return (
    <section
      id="difference"
      className="section-y relative isolate overflow-hidden bg-void"
    >
      <Glow at="78% 8%" size="55% 50%" intensity={0.1} />
      <div
        aria-hidden
        className="tech-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="shell">
        <SectionHeader
          index="01"
          eyebrow="The Difference"
          title={[
            "A gym should understand",
            "your body before",
            "it trains it.",
          ]}
          lede="Beyond Limit is a medical lifestyle centre in Nungambakkam — founded and clinically supervised by a practising doctor."
        />

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          <FadeUp className="lg:col-span-4">
            <ArgumentCell cell={setup} />
          </FadeUp>

          <FadeUp delay={0.08} className="lg:col-span-8">
            <ArgumentCell cell={inversion} />
          </FadeUp>

          <FadeUp delay={0.04} className="lg:col-span-5">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon lg:h-full lg:aspect-auto lg:min-h-[20rem]">
              <Parallax distance={22} className="h-full w-full">
                <Image
                  src="/media/dumbbells.jpg"
                  alt="Custom Beyond Doc dumbbells racked on the training floor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="scale-[1.14] object-cover [object-position:52%_45%]"
                />
              </Parallax>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 p-5 lg:p-6">
                <span className="eyebrow text-paper">Beyond Doc</span>
                <span className="eyebrow text-dim">Custom cast</span>
              </div>
            </ImageReveal>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-7">
            <ArgumentCell cell={consequence} />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
