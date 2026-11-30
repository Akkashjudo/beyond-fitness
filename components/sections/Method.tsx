"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { method } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp, LineReveal, RuleWipe } from "@/components/motion";
import { Glow } from "@/components/ui/Glow";

/**
 * The signature section.
 *
 * Desktop: the masthead and a photograph stay pinned on the left while the
 * five stages scroll past on the right; whichever stage is crossing the middle
 * of the viewport swaps the photograph and lights its own row.
 *
 * Mobile: the same five stages as a plain vertical timeline — the sticky
 * choreography would fight the small viewport.
 *
 * The section sits on `ink` rather than `void` so it lifts a step out of the
 * sections either side of it without needing a border to say so.
 */
export function Method() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="method"
      className="section-y grain relative isolate overflow-hidden bg-ink"
    >
      <Glow at="12% 30%" size="48% 60%" intensity={0.1} />

      <div className="shell">
        {/* ---------------- Masthead ---------------- */}
        <div>
          <RuleWipe />
          <FadeUp y={12} className="eyebrow mt-6 flex items-center gap-3 text-dim md:mt-8">
            <span className="text-pink">02</span>
            <span>The Beyond Method</span>
          </FadeUp>
          <h2 className="display mt-6 max-w-[16ch] text-[length:var(--step-h2)] text-chalk">
            <LineReveal>Five stages.</LineReveal>
            <LineReveal delay={0.08}>
              One <span className="editorial text-pink">continuous loop.</span>
            </LineReveal>
          </h2>
          <FadeUp delay={0.15} className="lede mt-6">
            Every member moves through the same protocol — and comes out with a
            plan no one else is following.
          </FadeUp>
        </div>

        {/* ---------------- Desktop: pinned image + scrolling stages ------- */}
        <div className="mt-16 hidden gap-x-14 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-[calc(var(--header-h)+3rem)]">
              <div className="relative aspect-[4/5] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon">
                {method.map((stage, i) => (
                  <motion.div
                    key={stage.n}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={active !== i}
                  >
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="(max-width: 1024px) 1px, 1200px"
                      style={{ objectPosition: stage.position }}
                      className="object-cover"
                    />
                  </motion.div>
                ))}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent"
                />
                {/* The stage number, set large over the photograph's foot. */}
                <span
                  aria-hidden
                  className="display-xl absolute bottom-4 left-5 text-[4rem] leading-none text-chalk/90 mix-blend-overlay"
                >
                  {method[active]?.n}
                </span>
              </div>

              {/* Progress rail */}
              <div className="mt-5 flex items-center gap-2">
                {method.map((stage, i) => (
                  <span
                    key={stage.n}
                    className={cn(
                      "h-px flex-1 transition-colors duration-500",
                      i <= active
                        ? "bg-pink"
                        : "bg-[color:var(--color-rule)]",
                    )}
                  />
                ))}
                <span className="eyebrow ml-3 shrink-0 text-dim">
                  {method[active]?.n} /{" "}
                  {method.length.toString().padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7">
            {method.map((stage, i) => (
              <Stage key={stage.n} index={i} onActive={setActive}>
                <div className="relative flex gap-6 border-t border-[color:var(--color-rule-soft)] py-14 xl:gap-8">
                  {/* Active marker: a pink rule that grows along the row's
                      top edge, so the eye can find the live stage without
                      relying on the text colour change alone. */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-0 h-px origin-left bg-pink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === i ? "w-full scale-x-100" : "w-full scale-x-0",
                    )}
                  />
                  <span
                    className={cn(
                      "eyebrow shrink-0 pt-2 transition-colors duration-500",
                      active === i ? "text-pink" : "text-dim/70",
                    )}
                  >
                    {stage.n}
                  </span>
                  <div>
                    <h3
                      className={cn(
                        "display text-[length:var(--step-h3)] transition-colors duration-500",
                        active === i ? "text-chalk" : "text-paper/45",
                      )}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={cn(
                        "editorial mt-2 text-[1.125rem] transition-colors duration-500",
                        active === i ? "text-pink" : "text-ash/70",
                      )}
                    >
                      {stage.lede}
                    </p>
                    <p
                      className={cn(
                        "mt-4 max-w-[46ch] transition-colors duration-500",
                        active === i ? "text-ash" : "text-ash/65",
                      )}
                    >
                      {stage.body}
                    </p>
                  </div>
                </div>
              </Stage>
            ))}
          </ol>
        </div>

        {/* ---------------- Mobile: vertical timeline ---------------------- */}
        <ol className="mt-12 lg:hidden">
          {method.map((stage, i) => (
            <FadeUp
              key={stage.n}
              delay={i * 0.04}
              as="li"
              className="relative flex gap-5 pb-10 last:pb-0"
            >
              {/* connector */}
              {i < method.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute top-6 bottom-0 left-[0.3125rem] w-px bg-[color:var(--color-rule)]"
                />
              ) : null}
              <span className="relative mt-[0.4rem] block size-2.5 shrink-0 rotate-45 bg-pink" />
              <div className="min-w-0">
                <span className="eyebrow text-dim">{stage.n}</span>
                <h3 className="display mt-2 text-[length:var(--step-h3)] text-chalk">
                  {stage.title}
                </h3>
                <p className="editorial mt-1.5 text-[1.0625rem] text-pink">
                  {stage.lede}
                </p>
                <p className="mt-3 text-ash">{stage.body}</p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Reports itself as active while it is crossing the middle band of the
 * viewport. The tall negative margins collapse the trigger area to a thin
 * line, so exactly one stage is ever active.
 */
function Stage({
  index,
  onActive,
  children,
}: {
  index: number;
  onActive: (i: number) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-50% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return <li ref={ref}>{children}</li>;
}
