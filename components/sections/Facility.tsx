import { Check } from "lucide-react";
import { amenities, facility, stats } from "@/lib/site";
import {
  Counter,
  FadeUp,
  LineReveal,
  RuleWipe,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Gallery } from "./Gallery";

/**
 * The facility: gallery first, then what is actually in the building, then
 * the numbers.
 *
 * Only the gallery is interactive, so only the gallery is a client component
 * — the amenity list and the stat row stay on the server.
 */
export function Facility() {
  return (
    <section id="facility" className="section-y bg-void">
      <div className="shell">
        <SectionHeader
          index="05"
          eyebrow={facility.eyebrow}
          title={[
            facility.headline[0],
            <span key="accent" className="accent text-pink">
              {facility.headline[1]}
            </span>,
          ]}
          lede={facility.lede}
        />
      </div>

      <Gallery />

      <div className="shell">
        {/* Honest labelling: two of the six frames are architectural renders. */}
        <FadeUp>
          <p className="mt-5 text-[0.8125rem] text-dim">
            Reception and entrance corridor shown as architectural renders.
          </p>
        </FadeUp>

        <div className="mt-14 lg:mt-20">
          <RuleWipe />
          <div className="grid gap-x-16 gap-y-8 pt-9 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="display text-[length:var(--step-h3)] text-chalk">
                <LineReveal>Everything on site.</LineReveal>
              </h3>
              <FadeUp delay={0.08}>
                <p className="mt-4 max-w-[40ch] text-ash">
                  Recovery is part of the programme rather than an upsell —
                  steam, ice baths and changing facilities are all in the
                  building.
                </p>
              </FadeUp>
            </div>

            <Stagger
              as="ul"
              stagger={0.04}
              className="grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6"
            >
              {amenities.map((item) => (
                <StaggerItem
                  key={item}
                  as="li"
                  className="flex items-center gap-3.5 border-b border-[color:var(--color-rule-soft)] py-3.5"
                >
                  <Check
                    aria-hidden
                    className="size-3.5 shrink-0 text-pink"
                    strokeWidth={2.5}
                  />
                  <span className="text-[0.9375rem] text-paper">{item}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-y border-[color:var(--color-rule)] lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <FadeUp
              key={stat.label}
              delay={i * 0.05}
              className="py-8 lg:py-10 lg:not-first:border-l lg:not-first:border-[color:var(--color-rule-soft)] lg:not-first:pl-8"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="figure-text block text-[clamp(2rem,4vw,2.75rem)] text-chalk">
                  <Counter to={stat.value} />
                  <span className="text-pink">{stat.suffix}</span>
                </span>
                <span className="label mt-3 block text-dim">{stat.label}</span>
              </dd>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
