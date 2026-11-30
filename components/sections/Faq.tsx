"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { faqs } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Accordion built on real buttons with aria-expanded/aria-controls, so it is
 * navigable by keyboard and announced correctly. Height is animated by motion
 * rather than by measuring scrollHeight, which keeps it correct when the text
 * reflows at a different breakpoint.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="section-y bg-void">
      <div className="shell">
        <SectionHeader
          index="07"
          eyebrow="Questions"
          title={[
            "Before you",
            <>
              <span className="editorial text-pink">book.</span>
            </>,
          ]}
        />

        <div className="mt-12 lg:mt-16 lg:max-w-[62rem]">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-button-${i}`;

            return (
              <FadeUp
                key={faq.q}
                delay={i * 0.04}
                className="relative border-t border-[color:var(--color-rule-soft)] last:border-b"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-0 left-0 h-px w-full origin-left bg-pink transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "scale-x-100" : "scale-x-0",
                  )}
                />
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start gap-6 py-6 text-left"
                  >
                    {/* Decorative ordinal — kept out of the heading's
                        accessible name, which should read as the question. */}
                    <span
                      aria-hidden
                      className={cn(
                        "eyebrow shrink-0 pt-1.5 transition-colors duration-300",
                        isOpen ? "text-pink" : "text-dim",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "display flex-1 text-[length:var(--step-h3)] transition-colors duration-300",
                        isOpen
                          ? "text-chalk"
                          : "text-paper/80 group-hover:text-chalk",
                      )}
                    >
                      {faq.q}
                    </span>
                    {/* plus → minus */}
                    <span
                      aria-hidden
                      className="relative mt-2 block size-3.5 shrink-0"
                    >
                      <span
                        className={cn(
                          "absolute top-1/2 left-0 block h-px w-full -translate-y-1/2 transition-colors duration-300",
                          isOpen ? "bg-pink" : "bg-paper",
                        )}
                      />
                      <span
                        className={cn(
                          "absolute top-1/2 left-0 block h-px w-full -translate-y-1/2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isOpen ? "rotate-0 bg-pink" : "rotate-90 bg-paper",
                        )}
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pt-1 pb-7 pl-[2.75rem] text-ash">
                        {faq.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
