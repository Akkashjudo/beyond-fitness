"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { hero } from "@/lib/site";

/**
 * One photograph, one headline, two actions. No badges, no floating cards,
 * no stacked gradients.
 *
 * The entrance is CSS (`.rise` / `.unmask`), not the motion runtime: the hero
 * carries the LCP text and the primary CTA, and neither should wait on — or
 * be hidden by — client JS. Motion drives only the scroll-linked parallax,
 * which is inherently a JS concern and degrades to nothing.
 *
 * Three scrim layers rather than one flat overlay, which muddied the
 * mid-tones: a top-down wash carrying the transparent header, a strong
 * bottom-up wash carrying the headline, and a left-weighted wash holding the
 * type column where the photograph opens up on wide viewports.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative isolate flex min-h-[max(34rem,88svh)] flex-col justify-end overflow-hidden bg-void lg:min-h-[92svh]"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduced ? undefined : { y: imageY }}
      >
        <Image
          src="/media/floor-overview.jpg"
          alt="The main training floor at Beyond Limit, Nungambakkam"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          // Narrow viewports crop the sides hard, so bias right onto the
          // racks and the lit wall; wide viewports show the full 3:2 frame.
          className="scale-[1.03] object-cover [object-position:62%_52%] sm:[object-position:56%_52%] lg:[object-position:50%_54%]"
          quality={82}
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-void/85 via-void/40 to-void/45"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[80%] bg-gradient-to-t from-void via-void/88 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-void/85 via-void/20 to-transparent"
      />

      <motion.div
        className="shell-wide relative w-full pt-[calc(var(--header-h)+3rem)] pb-12 lg:pb-16"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <p className="rise label flex items-center gap-3 text-ash" style={d(60)}>
          <span className="inline-block size-1.5 shrink-0 rotate-45 bg-pink" />
          <span>{hero.eyebrow}</span>
        </p>

        <h1 className="display-hero mt-6 max-w-[19ch] text-[length:var(--step-hero)] text-chalk lg:mt-8">
          {hero.headline.map((line, i) => (
            <span
              key={line}
              className="-mb-[0.14em] block overflow-hidden pb-[0.18em]"
            >
              <span className="unmask block" style={d(130 + i * 80)}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p
          className="rise mt-6 max-w-[52ch] text-[length:var(--step-lede)] leading-[1.6] text-ash lg:mt-7"
          style={d(300)}
        >
          {hero.description}
        </p>

        <div
          className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-10"
          style={d(370)}
        >
          <Button href="#contact" variant="primary" size="lg" arrow>
            {hero.primaryCta}
          </Button>
          <Button href="#approach" variant="outline" size="lg">
            {hero.secondaryCta}
          </Button>
        </div>

        {/* Facts as annotation on a rule, not as cards. */}
        <dl
          className="rise mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t border-[color:var(--color-rule)] pt-5 lg:mt-14"
          style={d(440)}
        >
          {hero.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline gap-2.5">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="flex items-baseline gap-2.5">
                <span className="figure-text text-[1.0625rem] text-chalk">
                  {fact.value}
                  {fact.unit ? (
                    <span className="ml-1 text-[0.8125rem] font-medium text-ash">
                      {fact.unit}
                    </span>
                  ) : null}
                </span>
                <span className="label text-dim">{fact.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
