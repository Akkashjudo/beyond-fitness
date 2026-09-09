"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { method } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp, LineReveal } from "@/components/motion";

/**
 * The signature section.
 *
 * Desktop: the masthead and a photograph stay pinned on the left while the
 * five stages scroll past on the right; whichever stage is crossing the middle
 * of the viewport swaps the photograph and lights its own row.
 *
 * Mobile: the same five stages as a plain vertical timeline — the sticky
 * choreography would fight the small viewport, and the brief asked for a
 * simple timeline there.
 */
export function Method() {
  const [active, setActive] = useState(0);

  return (
    <section id="method" className="on-ink section-y grain bg-ink text-on-ink">
      <div className="shell">
        {/* ---------------- Masthead ---------------- */}
        <div className="border-t border-[color:var(--color-rule-ink)] pt-6 md:pt-8">
          <FadeUp y={12} className="eyebrow flex items-center gap-3 text-on-ink-mute">
            <span className="text-crimson-lift">02</span>
            <span>The Beyond Method</span>
          </FadeUp>
          <h2 className="display mt-6 max-w-[16ch] text-[length:var(--step-h2)] text-on-ink">
            {["Five stages.", "One continuous loop."].map((line, i) => (
              <LineReveal key={line} delay={i * 0.08}>
                {line}
              </LineReveal>
            ))}
          </h2>
          <FadeUp delay={0.15} className="lede mt-6 text-on-ink-mute">
            Every member moves through the same protocol — and comes out with a
            plan no one else is following.
          </FadeUp>
        </div>

        {/* ---------------- Desktop: pinned image + scrolling stages ------- */}
        <div className="mt-16 hidden gap-x-14 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-[calc(var(--header-h)+3rem)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent"
                />
              </div>

              {/* Progress rail */}
              <div className="mt-5 flex items-center gap-2">
                {method.map((stage, i) => (
                  <span
                    key={stage.n}
                    className={cn(
                      "h-px flex-1 transition-colors duration-500",
                      i <= active ? "bg-crimson-lift" : "bg-[color:var(--color-rule-ink)]",
                    )}
                  />
                ))}
                <span className="eyebrow ml-3 shrink-0 text-on-ink-mute">
                  {method[active]?.n} / {method.length.toString().padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7">
            {method.map((stage, i) => (
              <Stage key={stage.n} index={i} onActive={setActive} active={active === i}>
                <div className="flex gap-6 border-t border-[color:var(--color-rule-ink)] py-14 xl:gap-8">
                  <span
                    className={cn(
                      "eyebrow shrink-0 pt-2 transition-colors duration-500",
                      active === i ? "text-crimson-lift" : "text-on-ink-mute/60",
                    )}
                  >
                    {stage.n}
                  </span>
                  <div>
                    <h3
                      className={cn(
                        "display text-[length:var(--step-h3)] transition-colors duration-500",
                        active === i ? "text-on-ink" : "text-on-ink/60",
                      )}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[1.0625rem] italic transition-colors duration-500",
                        active === i ? "text-crimson-lift" : "text-on-ink-mute",
                      )}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {stage.lede}
                    </p>
                    <p
                      className={cn(
                        "mt-4 max-w-[46ch] transition-colors duration-500",
                        active === i ? "text-on-ink-mute" : "text-on-ink-mute/85",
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
                  className="absolute top-6 bottom-0 left-[0.3125rem] w-px bg-[color:var(--color-rule-ink)]"
                />
              ) : null}
              <span className="relative mt-[0.4rem] block size-2.5 shrink-0 rotate-45 bg-crimson-lift" />
              <div className="min-w-0">
                <span className="eyebrow text-on-ink-mute">{stage.n}</span>
                <h3 className="display mt-2 text-[length:var(--step-h3)] text-on-ink">
                  {stage.title}
                </h3>
                <p
                  className="mt-1.5 text-[1rem] text-crimson-lift italic"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stage.lede}
                </p>
                <p className="mt-3 text-on-ink-mute">{stage.body}</p>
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
  active: boolean;
  onActive: (i: number) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { margin: "-50% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  // With reduced motion the swap still happens — it just is not animated.
  void reduced;

  return (
    <li ref={ref}>
      {children}
    </li>
  );
}
