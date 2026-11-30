import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { contact, founder } from "@/lib/site";
import { FadeUp, ImageReveal, LineReveal, RuleWipe } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/Icons";
import { Glow } from "@/components/ui/Glow";

/**
 * The credibility section. The portrait runs to the left page edge so the
 * layout reads as a spread rather than as a centred "meet the team" card,
 * and the credentials sit directly beneath it as verified chips rather than
 * being buried in the prose.
 *
 * Every credential, role and quote here is carried over verbatim.
 */
export function Founder() {
  return (
    <section
      id="founder"
      className="section-y relative isolate overflow-hidden bg-void"
    >
      <Glow at="20% 40%" size="50% 60%" intensity={0.09} />

      <div className="grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-16">
        {/* Portrait — bleeds off the left edge on desktop */}
        <div className="lg:col-span-5">
          <div className="relative">
            {/* A pink corner bracket, offset behind the photograph. It is the
                one piece of pure decoration in the section, and it is there
                to stop the portrait floating in the black. */}
            <span
              aria-hidden
              className="absolute -top-3 -right-3 hidden h-24 w-24 border-t border-r border-pink lg:block"
            />
            <ImageReveal
              from="left"
              className="relative aspect-[4/5] w-full overflow-hidden bg-carbon sm:aspect-[3/4] lg:aspect-[7/9]"
            >
              <Image
                src={founder.image}
                alt={`${founder.name}, founder of Beyond Limit`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                // Face sits ~60% across; 38% down clears the magenta paint
                // splash in the source's top-right without dropping the head.
                className="object-cover [object-position:60%_38%]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/55 via-transparent to-transparent"
              />
            </ImageReveal>
          </div>

          <div className="shell mt-5 flex flex-wrap gap-2.5 lg:pl-[var(--gutter)]">
            {founder.credentials.map((c, i) => (
              <FadeUp
                key={c}
                delay={i * 0.06}
                as="span"
                className="eyebrow inline-flex items-center gap-2 border border-[color:var(--color-rule)] bg-carbon px-3 py-2 text-ash"
              >
                <BadgeCheck aria-hidden className="size-3.5 text-pink" />
                {c}
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Copy */}
        <div className="shell lg:col-span-6 lg:col-start-7 lg:pr-[var(--gutter)] lg:pl-0">
          <RuleWipe />
          <FadeUp y={12} className="eyebrow mt-6 flex items-center gap-3 text-dim">
            <span className="text-pink">03</span>
            <span>Doctor-Led</span>
          </FadeUp>

          <h2 className="display mt-6 text-[length:var(--step-h2)] text-chalk">
            <LineReveal>Performance starts with</LineReveal>
            <LineReveal delay={0.08}>
              <span className="editorial text-pink">
                understanding your health.
              </span>
            </LineReveal>
          </h2>

          <FadeUp delay={0.12} className="mt-8">
            <p className="structural text-[1.1875rem] text-chalk">
              {founder.name}
            </p>
            <p className="eyebrow mt-2.5 text-dim">{founder.role}</p>
          </FadeUp>

          {founder.body.map((para, i) => (
            <FadeUp key={para} delay={0.16 + i * 0.05}>
              <p className="mt-5 max-w-[54ch] text-ash">{para}</p>
            </FadeUp>
          ))}

          <FadeUp delay={0.26}>
            <blockquote className="relative mt-10 border-l-2 border-pink pl-6">
              <span
                aria-hidden
                className="editorial absolute -top-5 -left-1 text-[3.5rem] leading-none text-pink/25"
              >
                &ldquo;
              </span>
              <p className="editorial text-[length:var(--step-h3)] text-paper">
                {founder.quote}
              </p>
            </blockquote>
          </FadeUp>

          <FadeUp delay={0.3}>
            <dl className="mt-10 grid grid-cols-2 gap-px border border-[color:var(--color-rule-soft)] bg-[color:var(--color-rule-soft)] sm:grid-cols-4">
              {founder.facts.map((fact) => (
                <div key={fact.label} className="bg-carbon px-4 py-5">
                  <dt className="eyebrow text-dim">{fact.label}</dt>
                  <dd className="mt-2.5 text-[0.9375rem] leading-snug text-chalk">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>

          <FadeUp delay={0.34} className="mt-9 flex flex-wrap gap-3">
            <Button href="#contact" arrow>
              Book a Consultation
            </Button>
            <Button
              href={contact.founderInstagram}
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon className="size-4" />
              Follow Dr. Ram
            </Button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
