"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { philosophy } from "@/lib/site";
import { LineReveal } from "@/components/motion";

/**
 * A full-bleed pause between chapters. One idea, one photograph, no controls.
 *
 * This slot previously held a second personalisation argument that restated
 * the Difference section almost word for word ("two people, one goal,
 * opposite plans"). Same position, same visual treatment, genuinely new
 * message: the philosophy the brief asked for.
 */
export function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      ref={ref}
      className="grain relative isolate flex min-h-[26rem] items-center overflow-hidden bg-void py-20 lg:min-h-[32rem] lg:py-28"
    >
      <motion.div
        className="absolute inset-0 -z-20 scale-110"
        style={reduced ? undefined : { y }}
      >
        <Image
          src="/media/strength-bay.jpg"
          alt=""
          aria-hidden
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover [object-position:55%_50%] opacity-45"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-void via-void/85 to-void/30"
      />

      <div className="shell relative">
        <p className="label flex items-center gap-3 text-pink">
          <span className="inline-block size-1.5 rotate-45 bg-pink" />
          {philosophy.eyebrow}
        </p>

        <h2 className="display mt-6 max-w-[20ch] text-[length:var(--step-h1)] text-chalk">
          {philosophy.headline.map((line, i) => (
            <LineReveal key={line} delay={i * 0.07}>
              {i === 1 ? <span className="accent text-pink">{line}</span> : line}
            </LineReveal>
          ))}
        </h2>

        <motion.p
          className="mt-7 max-w-[56ch] text-[length:var(--step-lede)] leading-[1.6] text-ash"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {philosophy.body}
        </motion.p>
      </div>
    </section>
  );
}
