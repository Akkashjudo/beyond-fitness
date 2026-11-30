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
import { site } from "@/lib/site";

const FACTS = [
  ["5,000", "sq ft facility"],
  ["05", "stage method"],
  ["1:1", "coaching attention"],
] as const;

/**
 * One photograph, one headline, two actions. No cards, no floating chips.
 *
 * The entrance is CSS (`.rise` / `.unmask`), not the motion runtime: the hero
 * carries the LCP text and the primary CTA, and neither should wait on — or be
 * hidden by — client JS. Motion is used only for the scroll-linked parallax,
 * which is inherently a JS concern and degrades to nothing.
 *
 * The scrims are three layers rather than one flat overlay, which muddied the
 * mid-tones: a top-down wash that carries the transparent header, a strong
 * bottom-up wash that carries the headline, and a left-weighted wash that
 * holds the type column at wide viewports where the photo opens up.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "32%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative isolate flex min-h-[max(36rem,90svh)] flex-col justify-end overflow-hidden bg-void lg:min-h-[94svh]"
    >
      {/* ---- Photograph ------------------------------------------------- */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduced ? undefined : { y: imageY }}
      >
        <Image
          src="/media/training-floor.jpg"
          alt="The training floor at Beyond Limit, Nungambakkam"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          // Narrow viewports crop the sides hard, so bias left-of-centre onto
          // the racks; wide viewports can show the full frame.
          className="scale-[1.03] object-cover [object-position:38%_55%] sm:[object-position:45%_55%] lg:[object-position:50%_58%]"
          quality={82}
        />
      </motion.div>

      {/* ---- Scrims ----------------------------------------------------- */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-void/85 via-void/35 to-void/40"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[82%] bg-gradient-to-t from-void via-void/85 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-void/80 via-transparent to-transparent"
      />

      {/* ---- Content ---------------------------------------------------- */}
      <motion.div
        className="shell-wide relative w-full pt-[calc(var(--header-h)+3rem)] pb-12 lg:pb-16"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <p
          className="rise eyebrow flex items-start gap-3 text-ash"
          style={d(60)}
        >
          <span className="mt-[0.28em] inline-block size-1.5 shrink-0 rotate-45 bg-pink" />
          <span>
            {site.name} — {site.tagline} · Nungambakkam, Chennai
          </span>
        </p>

        <h1 className="display-xl mt-7 text-[length:var(--step-hero)] text-chalk uppercase lg:mt-9">
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.18em]">
            <span className="unmask block" style={d(120)}>
              Go Beyond
            </span>
          </span>
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.18em]">
            <span className="unmask block" style={d(190)}>
              Your <span className="text-pink">Limits.</span>
            </span>
          </span>
        </h1>

        {/* The editorial counterpoint — the one line on the page that is not
            set in the grotesque, which is exactly why it reads. */}
        <p
          className="rise editorial mt-6 text-[length:var(--step-h3)] text-paper/90 lg:mt-7"
          style={d(300)}
        >
          Bloodwork first. Then the barbell.
        </p>

        <p
          className="rise mt-5 max-w-[46ch] text-[length:var(--step-lede)] leading-[1.55] text-ash"
          style={d(360)}
        >
          A doctor-led lifestyle centre where training and nutrition are
          engineered around your diagnostics — not around a template.
        </p>

        <div
          className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-11"
          style={d(430)}
        >
          <Button href="#contact" variant="primary" size="lg" arrow>
            Book a Consultation
          </Button>
          <Button href="#facility" variant="outline" size="lg">
            Explore the Facility
          </Button>
        </div>

        {/* ---- Bottom rail: facts as annotation, not as cards ----------- */}
        <div
          className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[color:var(--color-rule)] pt-5 lg:mt-14"
          style={d(510)}
        >
          {FACTS.map(([value, label]) => (
            <span key={label} className="flex items-baseline gap-2.5">
              <span className="structural text-[1.125rem] text-chalk">
                {value}
              </span>
              <span className="eyebrow text-dim">{label}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
