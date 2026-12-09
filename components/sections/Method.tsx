"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { method } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp, LineReveal, RuleWipe } from "@/components/motion";

/**
 * The signature section.
 *
 * Desktop: the photograph stays pinned on the left while the five stages
 * scroll past on the right; whichever stage is crossing the middle of the
 * viewport swaps the photograph and lights its own row.
 *
 * Mobile: the same five stages as a plain vertical timeline — the sticky
 * choreography would fight a small viewport.
 *
 * Sits on `ink` so it steps away from the sections either side without
 * needing a divider to say so.
 */
export function Method() {
  const [active, setActive] = useState(0);
  const stages = method.stages;

  return (
    <section id="approach" className="section-y grain bg-ink">
      <div className="shell">
        <div>
          <RuleWipe />
          <FadeUp
            y={10}
            className="label mt-6 flex items-center gap-3 text-dim md:mt-8"
          >
            <span className="text-pink">02</span>
            <span>{method.eyebrow}</span>
          </FadeUp>
          <h2 className="display mt-6 max-w-[18ch] text-[length:var(--step-h2)] text-chalk">
            {method.headline.map((line, i) => (
              <LineReveal key={line} delay={i * 0.07}>
                {i === 1 ? <span className="accent text-pink">{line}</span> : line}
              </LineReveal>
            ))}
          </h2>
          <FadeUp delay={0.12} className="lede mt-5">
            {method.lede}
          </FadeUp>
        </div>

        {/* ---------------- Desktop ---------------------------------- */}
        <div className="mt-14 hidden gap-x-16 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-[calc(var(--header-h)+3rem)]">
              {/* 4:3, not the previous 4:5 — the photography is 3:2, and a
                  portrait box would have thrown away 47% of every frame. */}
              <div className="relative aspect-[4/3] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon">
                {stages.map((stage, i) => (
                  <motion.div
                    key={stage.n}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.03,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={active !== i}
                  >
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 1px, 40vw"
                      style={{ objectPosition: stage.position }}
                      className="object-cover"
                    />
                  </motion.div>
                ))}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent"
                />
              </div>

              <div className="mt-5 flex items-center gap-2">
                {stages.map((stage, i) => (
                  <span
                    key={stage.n}
                    className={cn(
                      "h-px flex-1 transition-colors duration-500",
                      i <= active ? "bg-pink" : "bg-[color:var(--color-rule)]",
                    )}
                  />
                ))}
                <span className="label ml-3 shrink-0 text-dim">
                  {stages[active]?.n} / {String(stages.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {stages.map((stage, i) => (
              <Stage key={stage.n} index={i} onActive={setActive}>
                <div className="relative flex gap-7 border-t border-[color:var(--color-rule-soft)] py-12 xl:gap-9">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-0 h-px w-full origin-left bg-pink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === i ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  <span
                    className={cn(
                      "figure-text shrink-0 pt-1 text-[1.25rem] transition-colors duration-500",
                      active === i ? "text-pink" : "text-dim/60",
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
                        "accent mt-2 text-[1.0625rem] transition-colors duration-500",
                        active === i ? "text-pink" : "text-ash/60",
                      )}
                    >
                      {stage.lede}
                    </p>
                    <p
                      className={cn(
                        "mt-3.5 max-w-[48ch] transition-colors duration-500",
                        active === i ? "text-ash" : "text-ash/60",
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

        {/* ---------------- Mobile ----------------------------------- */}
        <ol className="mt-10 lg:hidden">
          {stages.map((stage, i) => (
            <FadeUp
              key={stage.n}
              delay={i * 0.04}
              as="li"
              className="relative flex gap-5 pb-9 last:pb-0"
            >
              {i < stages.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute top-6 bottom-0 left-[0.3125rem] w-px bg-[color:var(--color-rule)]"
                />
              ) : null}
              <span className="relative mt-[0.45rem] block size-2.5 shrink-0 rotate-45 bg-pink" />
              <div className="min-w-0">
                <span className="label text-dim">{stage.n}</span>
                <h3 className="display mt-2 text-[length:var(--step-h3)] text-chalk">
                  {stage.title}
                </h3>
                <p className="accent mt-1.5 text-[1rem] text-pink">
                  {stage.lede}
                </p>
                <p className="mt-2.5 text-ash">{stage.body}</p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Reports itself active while crossing the middle band of the viewport. The
 * tall negative margins collapse the trigger area to a thin line, so exactly
 * one stage is ever active.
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
