"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/site";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One member at a time, set at display scale.
 *
 * No avatars, no star rows, no three-up card grid — the quote is the content,
 * so it gets the whole column. The clinical outcomes members describe are
 * theirs, so they stay in quotation marks and carry a plain disclosure rather
 * than being restated as claims by the business.
 */
export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const item = testimonials[index];

  const go = (step: number) =>
    setState(([i]) => [
      (i + step + testimonials.length) % testimonials.length,
      step,
    ]);

  return (
    <section id="stories" className="section-y bg-linen">
      <div className="shell">
        <SectionHeader
          index="06"
          eyebrow="Member Stories"
          title={["Real people.", "Measured progress."]}
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-9">
            {/* Fixed min-height keeps the controls from jumping between
                quotes of different lengths. */}
            <div className="relative min-h-[15rem] sm:min-h-[13rem] lg:min-h-[15rem]">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <p className="display max-w-[24ch] text-[length:var(--step-h2)] text-ink">
                    <span aria-hidden className="text-crimson">
                      &ldquo;
                    </span>
                    {item.quote}
                    <span aria-hidden className="text-crimson">
                      &rdquo;
                    </span>
                  </p>
                  <footer className="mt-8 flex items-baseline gap-4">
                    <cite className="structural text-[0.9375rem] text-ink not-italic">
                      {item.name}
                    </cite>
                    <span className="eyebrow text-faint">{item.meta}</span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-[color:var(--color-rule)] pt-6">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous story"
                  className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-on-ink"
                >
                  <ArrowLeft aria-hidden className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next story"
                  className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-on-ink"
                >
                  <ArrowRight aria-hidden className="size-4" />
                </button>
              </div>
              <span className="eyebrow text-faint">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <FadeUp delay={0.15} className="lg:col-span-3 lg:self-end">
            <p className="border-l border-[color:var(--color-rule)] pl-5 text-[0.8125rem] leading-relaxed text-faint">
              Member accounts are individual experiences shared in their own
              words. Results depend on your starting point, adherence and
              medical history, and are not a guaranteed outcome.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
