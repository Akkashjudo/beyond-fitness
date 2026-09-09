import Image from "next/image";
import { amenities, facilityGallery, stats } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  Counter,
  FadeUp,
  LineReveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * The facility, sold visually.
 *
 * The gallery is one horizontal rail at every breakpoint — it bleeds off the
 * right edge on desktop so the page reads as a spread that continues past the
 * fold, and it is a native snap-scroller on touch. Card widths alternate so
 * the rail has rhythm instead of reading as a row of equal tiles.
 */
export function Facility() {
  return (
    <section id="facility" className="section-y bg-bone">
      <div className="shell">
        <SectionHeader
          index="05"
          eyebrow="The Facility"
          title={["Built for better", "training."]}
          lede="5,000 sq ft in Nungambakkam — closer to a wellness clinic than a commercial gym floor."
        />
      </div>

      {/* ---------------- Gallery rail ---------------------------------- */}
      <FadeUp className="mt-14 lg:mt-20">
        <ul
          className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:gap-6"
          style={{
            paddingInline: "var(--gutter)",
            scrollPaddingInline: "var(--gutter)",
          }}
        >
          {facilityGallery.map((shot, i) => (
            <li
              key={shot.src + shot.caption}
              className={cn(
                "shrink-0 snap-start",
                // alternating widths give the rail a cadence
                i % 3 === 1
                  ? "w-[72vw] max-w-[26rem] md:w-[30rem] md:max-w-none"
                  : "w-[84vw] max-w-[32rem] md:w-[38rem] md:max-w-none",
              )}
            >
              <div
                className={cn(
                  "group relative overflow-hidden bg-linen",
                  i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]",
                )}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 90vw, 1100px"
                  style={{ objectPosition: shot.position }}
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-[0.9375rem] text-ink">{shot.caption}</span>
                <span className="eyebrow shrink-0 text-faint">{shot.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </FadeUp>

      {/* Honest labelling: two of the six images are architectural renders. */}
      <div className="shell">
        <FadeUp>
          <p className="mt-6 text-[0.75rem] text-faint">
            Reception and arrival corridor shown as architectural renders.
          </p>
        </FadeUp>

        {/* ---------------- Amenities --------------------------------- */}
        <div className="mt-16 grid gap-x-12 gap-y-10 border-t border-[color:var(--color-rule)] pt-10 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="display text-[length:var(--step-h3)] text-ink">
              <LineReveal>Everything on site.</LineReveal>
            </h3>
            <FadeUp delay={0.1}>
              <p className="mt-4 max-w-[38ch] text-mute">
                Recovery is part of the programme, not an upsell — steam, ice
                baths and changing facilities are all in the building.
              </p>
            </FadeUp>
          </div>

          <Stagger
            as="ul"
            stagger={0.05}
            className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6"
          >
            {amenities.map((item, i) => (
              <StaggerItem
                key={item}
                as="li"
                className="flex items-baseline gap-4 border-b border-[color:var(--color-rule-soft)] py-3.5"
              >
                <span className="eyebrow text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.9375rem] text-ink">{item}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* ---------------- Numbers ----------------------------------- */}
        <dl className="mt-16 grid grid-cols-2 gap-px border-y border-[color:var(--color-rule)] lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <FadeUp
              key={stat.label}
              delay={i * 0.06}
              className="py-8 lg:py-10 lg:not-first:border-l lg:not-first:border-[color:var(--color-rule)] lg:not-first:pl-8"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="structural block text-[clamp(2rem,4vw,2.75rem)] text-ink">
                  <Counter to={stat.value} />
                  <span className="text-crimson">{stat.suffix}</span>
                </span>
                <span className="eyebrow mt-3 block text-faint">
                  {stat.label}
                </span>
              </dd>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
