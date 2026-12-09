import Image from "next/image";
import { difference } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp, ImageReveal, Parallax } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

/**
 * Why this place and not the gym down the road.
 *
 * Deliberately not a numbered process — that is the next section's job. This
 * only has to land one idea: the order of operations is inverted here.
 *
 * Cells are anchored by large index numerals rather than by icons in boxes.
 * Three icon tiles is the most template-looking pattern on the web, and the
 * numerals also carry the reading order, which icons do not.
 */
function Cell({
  index,
  label,
  title,
  body,
  feature = false,
}: {
  index: string;
  label: string;
  title: string;
  body: string;
  feature?: boolean;
}) {
  return (
    <SpotlightCard className="flex h-full flex-col p-6 lg:p-8">
      <div className="flex items-baseline gap-4">
        <span
          className={cn(
            "figure-text text-[1.75rem]",
            feature ? "text-pink" : "text-dim",
          )}
        >
          {index}
        </span>
        <span className="label text-dim">{label}</span>
      </div>

      <h3
        className={cn(
          "display mt-6 text-chalk",
          feature
            ? "max-w-[18ch] text-[length:var(--step-h2)]"
            : "max-w-[17ch] text-[length:var(--step-h3)]",
        )}
      >
        {title}
      </h3>
      <p className="mt-4 max-w-[52ch] text-ash">{body}</p>

      {feature ? (
        <span
          aria-hidden
          className="mt-7 block h-px w-16 bg-pink"
        />
      ) : null}
    </SpotlightCard>
  );
}

export function Difference() {
  const [setup, inversion, consequence] = difference.cells;

  return (
    <section id="why" className="section-y bg-void">
      <div className="shell">
        <SectionHeader
          index="01"
          eyebrow={difference.eyebrow}
          title={difference.headline}
          lede={difference.lede}
        />

        {/* Widths vary (4/8, then 5/7) so the grid has cadence instead of
            reading as a row of equal tiles — while DOM order still matches
            reading order, so the argument holds with styles off. */}
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          <FadeUp className="lg:col-span-4">
            <Cell index="01" {...setup} />
          </FadeUp>

          <FadeUp delay={0.07} className="lg:col-span-8">
            <Cell index="02" {...inversion} feature />
          </FadeUp>

          <FadeUp delay={0.04} className="lg:col-span-5">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon lg:aspect-auto lg:h-full lg:min-h-[19rem]">
              <Parallax distance={20} className="h-full w-full">
                <Image
                  src="/media/dumbbells.jpg"
                  alt="Custom Beyond Doc dumbbells racked on the training floor"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="scale-[1.14] object-cover [object-position:52%_45%]"
                />
              </Parallax>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/90 via-void/15 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 p-5 lg:p-6">
                <span className="label text-paper">Beyond Doc</span>
                <span className="label text-dim">Custom cast</span>
              </figcaption>
            </ImageReveal>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <Cell index="03" {...consequence} />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
