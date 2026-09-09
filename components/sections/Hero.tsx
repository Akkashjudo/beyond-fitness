"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";

/**
 * One photograph, one headline, two actions. No cards, no floating chips.
 *
 * The entrance is CSS (`.rise` / `.unmask`), not the motion runtime: the hero
 * carries the LCP text and the primary CTA, and neither should wait on — or be
 * hidden by — client JS. Motion is used only for the scroll-linked parallax,
 * which is inherently a JS concern and degrades to nothing.
 *
 * The image is cropped so nothing important sits under the type, and the
 * scrims are two layers: a broad top-down wash that carries the transparent
 * header, and a stronger bottom-up wash that carries the headline. A single
 * flat overlay muddied the mid-tones.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

  return (
    <section
      ref={ref}
      className="on-ink grain relative isolate flex min-h-[max(34rem,88svh)] flex-col justify-end overflow-hidden bg-ink text-on-ink lg:min-h-[92svh]"
    >
      {/* ---- Photograph ------------------------------------------------- */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduced ? undefined : { y: imageY }}
      >
        <Image
          src="/media/training-floor.jpg"
          alt="The training floor at Beyond Fitness, Nungambakkam"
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
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/25 to-ink/30"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[78%] bg-gradient-to-t from-ink via-ink/78 to-transparent"
      />

      {/* ---- Content ---------------------------------------------------- */}
      <motion.div
        className="shell-wide relative w-full pt-[calc(var(--header-h)+3rem)] pb-10 lg:pb-14"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <p className="rise eyebrow flex items-start gap-3 text-on-ink-mute" style={d(60)}>
          <span className="mt-[0.3em] inline-block size-1.5 shrink-0 rounded-full bg-crimson-lift" />
          <span>Doctor-Led Fitness · Nungambakkam, Chennai</span>
        </p>

        <h1 className="display mt-6 max-w-[15ch] text-[length:var(--step-hero)] text-on-ink lg:mt-8">
          {["Bloodwork first.", "Then the barbell."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                className={`unmask block ${i === 1 ? "italic" : ""}`}
                style={d(120 + i * 70)}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p
          className="rise mt-6 max-w-[46ch] text-[length:var(--step-lede)] leading-[1.55] text-on-ink/75 lg:mt-7"
          style={d(300)}
        >
          A doctor-led lifestyle centre where training and nutrition are
          engineered around your diagnostics — not around a template.
        </p>

        <div
          className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-11"
          style={d(380)}
        >
          <Button href="#contact" variant="solid-on-ink" size="lg" arrow>
            Book a Consultation
          </Button>
          <Button href="#facility" variant="outline-on-ink" size="lg">
            Explore the Facility
          </Button>
        </div>

        {/* ---- Bottom rail: facts as annotation, not as cards ----------- */}
        <div
          className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[color:var(--color-rule-ink)] pt-5 lg:mt-14"
          style={d(460)}
        >
          {[
            ["5,000", "sq ft facility"],
            ["05", "stage method"],
            ["1:1", "coaching attention"],
          ].map(([value, label]) => (
            <span key={label} className="flex items-baseline gap-2">
              <span className="structural text-[1.0625rem] text-on-ink">
                {value}
              </span>
              <span className="eyebrow text-on-ink-mute">{label}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
