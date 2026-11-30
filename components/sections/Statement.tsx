"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { LineReveal } from "@/components/motion";

/**
 * A full-bleed pause between chapters. One idea, one photograph, no controls.
 *
 * This is the personalisation argument — the single most persuasive reason to
 * pay a premium — so it gets a whole screen and nothing competes with it.
 */
export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="grain relative isolate flex min-h-[28rem] items-center overflow-hidden bg-void py-24 lg:min-h-[36rem] lg:py-32"
    >
      <motion.div
        className="absolute inset-0 -z-20 scale-110"
        style={reduced ? undefined : { y }}
      >
        <Image
          src="/media/entrance.jpg"
          alt=""
          aria-hidden
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover [object-position:50%_50%] opacity-55"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-void via-void/80 to-void/25"
      />

      <div className="shell relative">
        <p className="eyebrow flex items-center gap-3 text-pink">
          <span className="inline-block size-1.5 rotate-45 bg-pink" />
          Personalisation
        </p>
        <p className="display mt-7 max-w-[17ch] text-[length:var(--step-h1)] text-chalk">
          <LineReveal>Two people can share</LineReveal>
          <LineReveal delay={0.08}>one goal and need</LineReveal>
          <LineReveal delay={0.16}>
            <span className="editorial text-pink">opposite plans.</span>
          </LineReveal>
        </p>
        <motion.p
          className="mt-8 max-w-[48ch] text-[length:var(--step-lede)] leading-[1.55] text-ash"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Age, hormones, deficiencies, recovery capacity, injury history, how
          you sleep and what you actually eat — all of it changes the answer.
          That is why the plan comes after the diagnostics, never before.
        </motion.p>
      </div>
    </section>
  );
}
