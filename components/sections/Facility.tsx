import { Check } from "lucide-react";
import { amenities, stats } from "@/lib/site";
import {
  Counter,
  FadeUp,
  LineReveal,
  RuleWipe,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Glow } from "@/components/ui/Glow";
import { Gallery } from "./Gallery";

/**
 * The facility, sold visually: the gallery rail leads, then what is actually
 * in the building, then the numbers.
 *
 * Only the gallery is interactive, so only the gallery is a client
 * component — the amenities list and the stat row stay on the server.
 */
export function Facility() {
  return (
    <section
      id="facility"
      className="section-y relative isolate overflow-hidden bg-void"
    >
      <Glow at="50% 100%" size="60% 45%" intensity={0.1} />

      <div className="shell">
        <SectionHeader
          index="05"
          eyebrow="The Facility"
          title={[
            "Built for better",
            <>
              <span className="editorial text-pink">training.</span>
            </>,
          ]}
          lede="5,000 sq ft in Nungambakkam — closer to a wellness clinic than a commercial gym floor."
        />
      </div>

      <Gallery />

      <div className="shell">
        {/* Honest labelling: two of the six images are architectural renders. */}
        <FadeUp>
          <p className="mt-6 text-[0.75rem] text-dim">
            Reception and arrival corridor shown as architectural renders.
          </p>
        </FadeUp>

        {/* ---------------- Amenities --------------------------------- */}
        <div className="mt-16 lg:mt-24">
          <RuleWipe />
          <div className="grid gap-x-12 gap-y-10 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="display text-[length:var(--step-h3)] text-chalk">
                <LineReveal>Everything on site.</LineReveal>
              </h3>
              <FadeUp delay={0.1}>
                <p className="mt-4 max-w-[38ch] text-ash">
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

        {/* ---------------- Numbers ----------------------------------- */}
        <dl className="mt-16 grid grid-cols-2 border-y border-[color:var(--color-rule)] lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <FadeUp
              key={stat.label}
              delay={i * 0.06}
              className="py-8 lg:py-10 lg:not-first:border-l lg:not-first:border-[color:var(--color-rule-soft)] lg:not-first:pl-8"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="structural block text-[clamp(2.125rem,4.2vw,3rem)] text-chalk">
                  <Counter to={stat.value} />
                  <span className="text-pink">{stat.suffix}</span>
                </span>
                <span className="eyebrow mt-3 block text-dim">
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
