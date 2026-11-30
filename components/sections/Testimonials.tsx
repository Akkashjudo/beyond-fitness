"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One member at a time, set at display scale.
 *
 * No avatars, no star rows, no three-up card grid — the quote is the content,
 * so it gets the whole column. Members are selectable by name in the right
 * rail as well as steppable with the arrows, so you can go straight to one
 * rather than cycling.
 *
 * The clinical outcomes members describe are theirs, so they stay in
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

  const select = (next: number) =>
    setState(([i]) => [next, next > i ? 1 : -1]);

  return (
    <section id="stories" className="section-y bg-ink">
      <div className="shell">
        <SectionHeader
          index="06"
          eyebrow="Member Stories"
          title={[
            "Real people.",
            <>
              <span className="editorial text-pink">Measured progress.</span>
            </>,
          ]}
        />

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* ---- The quote ------------------------------------------- */}
          <div className="lg:col-span-8">
            <SpotlightCard
              radius="30rem"
              className="flex h-full flex-col justify-between p-7 lg:p-10"
            >
              <span
                aria-hidden
                className="editorial block text-[4.5rem] leading-[0.6] text-pink/30"
              >
                &ldquo;
              </span>

              {/* Fixed min-height keeps the controls from jumping between
                  quotes of different lengths. */}
              <div className="relative mt-6 min-h-[14rem] sm:min-h-[12rem] lg:min-h-[13rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.blockquote
                    key={index}
                    initial={{ opacity: 0, y: direction >= 0 ? 18 : -18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: direction >= 0 ? -12 : 12 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <p className="display max-w-[26ch] text-[length:var(--step-h2)] text-chalk">
                      {item.quote}
                    </p>
                    <footer className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <cite className="structural text-[0.9375rem] text-pink not-italic">
                        {item.name}
                      </cite>
                      <span className="eyebrow text-dim">{item.meta}</span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="mt-10 flex items-center gap-6 border-t border-[color:var(--color-rule-soft)] pt-6">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous story"
                    className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:bg-pink hover:text-white"
                  >
                    <ArrowLeft aria-hidden className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next story"
                    className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:bg-pink hover:text-white"
                  >
                    <ArrowRight aria-hidden className="size-4" />
                  </button>
                </div>
                <span className="eyebrow text-dim">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>
            </SpotlightCard>
          </div>

          {/* ---- Member rail + disclosure ---------------------------- */}
          <FadeUp delay={0.12} className="lg:col-span-4">
            <ul>
              {testimonials.map((t, i) => (
                <li key={t.name}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={index === i}
                    className="group relative flex w-full items-baseline gap-4 border-t border-[color:var(--color-rule-soft)] py-5 text-left last:border-b"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0 left-0 h-px w-full origin-left bg-pink transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        index === i ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span
                      className={cn(
                        "eyebrow w-6 shrink-0 transition-colors duration-300",
                        index === i ? "text-pink" : "text-dim",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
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
                      <span className="eyebrow mt-1.5 block text-dim">
                        {t.meta}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="mt-7 border-l border-[color:var(--color-rule)] pl-5 text-[0.8125rem] leading-relaxed text-dim">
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
