"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonialSection, testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One member at a time, set at reading scale rather than at display scale.
 *
 * The previous version ran each quote at --step-h2, which made a three-line
 * quote the largest type on the page — louder than the headline above it.
 * These are member sentences, not headlines, so they are set as a lede: still
 * prominent, no longer shouting.
 *
 * Members are selectable by name as well as steppable, so you can go straight
 * to one. The clinical outcomes described are theirs, so they stay in
 * quotation marks and carry a plain disclosure rather than being restated as
 * claims by the business.
 */
export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const item = testimonials[index];

  const go = (step: number) =>
    setState(([i]) => [
      (i + step + testimonials.length) % testimonials.length,
      step,
    ]);

  const select = (next: number) => setState(([i]) => [next, next > i ? 1 : -1]);

  return (
    <section id="stories" className="section-y bg-ink">
      <div className="shell">
        <SectionHeader
          index="06"
          eyebrow={testimonialSection.eyebrow}
          title={[
            testimonialSection.headline[0],
            <span key="accent" className="accent text-pink">
              {testimonialSection.headline[1]}
            </span>,
          ]}
        />

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative min-h-[13rem] sm:min-h-[11rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: direction >= 0 ? 14 : -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: direction >= 0 ? -10 : 10 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p className="max-w-[46ch] text-[length:var(--step-lede)] leading-[1.6] text-paper">
                    <span aria-hidden className="mr-1 text-pink">
                      &ldquo;
                    </span>
                    {item.quote}
                    <span aria-hidden className="ml-0.5 text-pink">
                      &rdquo;
                    </span>
                  </p>
                  <footer className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <cite className="display text-[1rem] text-chalk not-italic">
                      {item.name}
                    </cite>
                    <span className="label text-dim">{item.meta}</span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center gap-6 border-t border-[color:var(--color-rule-soft)] pt-6">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous member story"
                  className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:bg-pink hover:text-white"
                >
                  <ArrowLeft aria-hidden className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next member story"
                  className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:bg-pink hover:text-white"
                >
                  <ArrowRight aria-hidden className="size-4" />
                </button>
              </div>
              <span className="label text-dim">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <FadeUp delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <ul>
              {testimonials.map((t, i) => (
                <li key={t.name}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={index === i}
                    className="group relative flex w-full items-baseline gap-4 border-t border-[color:var(--color-rule-soft)] py-4 text-left last:border-b"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0 left-0 h-px w-full origin-left bg-pink transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        index === i ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-[0.9375rem] transition-colors duration-300",
                          index === i
                            ? "text-chalk"
                            : "text-paper/55 group-hover:text-paper",
                        )}
                      >
                        {t.name}
                      </span>
                      <span className="label mt-1.5 block text-dim">
                        {t.meta}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-l border-[color:var(--color-rule)] pl-5 text-[0.8125rem] leading-relaxed text-dim">
              {testimonialSection.disclosure}
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
