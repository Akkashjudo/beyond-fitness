"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { contact, founder } from "@/lib/site";
import { FadeUp, LineReveal, RuleWipe } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/Icons";

/**
 * The credibility section, built around the portrait rather than the other
 * way round.
 *
 * The supplied photograph is shot on a pure black field, and the file is
 * tone-lifted so its background sits at exactly --color-void. That means it
 * needs no frame, no border and no card: it is placed flush to the left page
 * edge and simply becomes the page. A mask dissolves the base of the frame,
 * where the cream chair would otherwise end on a hard horizontal line.
 *
 * The source is 1125x2000 (9:16) and is never stretched — the container
 * crops vertically only, so the aspect ratio is always the camera's.
 */
export function Founder() {
  const reduced = useReducedMotion();

  return (
    <section
      id="founder"
      className="section-y relative isolate overflow-hidden bg-void"
    >
      <div className="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-14">
        {/* ---- Portrait: flush to the left edge, no frame -------------- */}
        <div className="lg:col-span-5">
          <motion.figure
            className="relative"
            initial={reduced ? false : { opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="portrait-fade relative aspect-[4/5] w-full lg:aspect-[7/10]">
              <Image
                src={founder.image}
                alt={`${founder.name}, founder of Beyond Limit`}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 44vw"
                // The source (1125x2000) is narrower than every container it
                // sits in, so cover crops vertically only — the horizontal
                // axis is never touched and the frame is never stretched.
                //
                // The source carries ~26% of empty headroom above the subject.
                // These Y values are solved per breakpoint so the crop opens
                // just above his head: 67% at 4:5, 100% at 7:10. Centring it
                // would park a quarter of the panel on empty black.
                className="object-cover [object-position:50%_67%] lg:[object-position:50%_100%]"
                quality={82}
              />
            </div>
          </motion.figure>
        </div>

        {/* ---- Copy --------------------------------------------------- */}
        <div className="shell lg:col-span-6 lg:col-start-7 lg:pr-[var(--gutter)] lg:pl-0">
          <RuleWipe />
          <FadeUp y={10} className="label mt-6 flex items-center gap-3 text-dim">
            <span className="text-pink">03</span>
            <span>{founder.eyebrow}</span>
          </FadeUp>

          <h2 className="display mt-6 text-[length:var(--step-h2)] text-chalk">
            {founder.headline.map((line, i) => (
              <LineReveal key={line} delay={i * 0.07}>
                {i === 1 ? <span className="accent text-pink">{line}</span> : line}
              </LineReveal>
            ))}
          </h2>

          <FadeUp delay={0.1} className="mt-7">
            <p className="display text-[1.25rem] text-chalk">{founder.name}</p>
            <p className="mt-2 text-[0.9375rem] text-ash">{founder.role}</p>
          </FadeUp>

          <FadeUp delay={0.14} className="mt-5 flex flex-wrap gap-2">
            {founder.credentials.map((c) => (
              <span
                key={c}
                className="label border border-[color:var(--color-rule)] px-3 py-2 text-ash"
              >
                {c}
              </span>
            ))}
          </FadeUp>

          {founder.body.map((para, i) => (
            <FadeUp key={para} delay={0.18 + i * 0.05}>
              <p className="mt-5 max-w-[56ch] text-ash">{para}</p>
            </FadeUp>
          ))}

          <FadeUp delay={0.28}>
            <blockquote className="mt-8 border-l-2 border-pink pl-6">
              <p className="display text-[length:var(--step-h3)] leading-[1.35] text-paper">
                {founder.quote}
              </p>
            </blockquote>
          </FadeUp>

          <FadeUp delay={0.32}>
            <dl className="mt-9 grid grid-cols-2 gap-px border border-[color:var(--color-rule-soft)] bg-[color:var(--color-rule-soft)] sm:grid-cols-4">
              {founder.facts.map((fact) => (
                <div key={fact.label} className="bg-void px-4 py-5">
                  <dt className="label text-dim">{fact.label}</dt>
                  <dd className="mt-2.5 text-[0.9375rem] leading-snug text-chalk">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>

          <FadeUp delay={0.36} className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact" arrow>
              Book Your Consultation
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
