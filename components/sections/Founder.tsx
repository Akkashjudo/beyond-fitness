import Image from "next/image";
import { contact, founder } from "@/lib/site";
import { FadeUp, ImageReveal, LineReveal } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/Icons";

/**
 * The credibility section. The portrait runs to the left page edge so the
 * layout reads as a spread rather than a centred "meet the team" card.
 */
export function Founder() {
  return (
    <section id="founder" className="section-y bg-bone">
      <div className="grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-16">
        {/* Portrait — bleeds off the left edge on desktop */}
        <div className="lg:col-span-5">
          <ImageReveal
            from="left"
            className="relative aspect-[4/5] w-full overflow-hidden bg-linen sm:aspect-[3/4] lg:aspect-[7/9]"
          >
            <Image
              src={founder.image}
              alt={`${founder.name}, founder of Beyond Fitness`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              // Face sits ~60% across; 38% down clears the magenta paint splash
              // in the top-right corner of the source without dropping the head.
              className="object-cover [object-position:60%_38%]"
            />
          </ImageReveal>

          <div className="shell mt-4 flex flex-wrap gap-x-3 gap-y-2 lg:pl-[var(--gutter)]">
            {founder.credentials.map((c) => (
              <FadeUp
                key={c}
                as="span"
                className="eyebrow border border-[color:var(--color-rule)] px-3 py-2 text-mute"
              >
                {c}
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Copy */}
        <div className="shell lg:col-span-6 lg:col-start-7 lg:pr-[var(--gutter)] lg:pl-0">
          <FadeUp
            y={12}
            className="eyebrow flex items-center gap-3 border-t border-[color:var(--color-rule)] pt-6 text-faint"
          >
            <span className="text-crimson">03</span>
            <span>Doctor-Led</span>
          </FadeUp>

          <h2 className="display mt-6 text-[length:var(--step-h2)] text-ink">
            <LineReveal>Performance starts with</LineReveal>
            <LineReveal delay={0.08}>
              <span className="italic">understanding your health.</span>
            </LineReveal>
          </h2>

          <FadeUp delay={0.12} className="mt-7">
            <p className="structural text-[1.0625rem] text-ink">
              {founder.name}
            </p>
            <p className="eyebrow mt-2 text-faint">{founder.role}</p>
          </FadeUp>

          {founder.body.map((para, i) => (
            <FadeUp key={para} delay={0.16 + i * 0.05}>
              <p className="mt-5 max-w-[54ch] text-body/90">{para}</p>
            </FadeUp>
          ))}

          <FadeUp delay={0.26}>
            <blockquote className="mt-9 border-l-2 border-crimson pl-6">
              <p className="display text-[length:var(--step-h3)] text-ink italic">
                {founder.quote}
              </p>
            </blockquote>
          </FadeUp>

          <FadeUp delay={0.3}>
            <dl className="mt-10 grid grid-cols-2 gap-px border border-[color:var(--color-rule)] bg-[color:var(--color-rule)] sm:grid-cols-4">
              {founder.facts.map((fact) => (
                <div key={fact.label} className="bg-bone px-4 py-5">
                  <dt className="eyebrow text-faint">{fact.label}</dt>
                  <dd className="mt-2.5 text-[0.9375rem] leading-snug text-ink">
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
