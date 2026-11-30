"use client";

/**
 * Shared motion vocabulary.
 *
 * Four gestures, used everywhere, so the whole site moves with one accent:
 *   FadeUp      — content arrives from just below, never far
 *   Stagger     — siblings arrive in sequence
 *   LineReveal  — a line of type slides up out of a mask
 *   ImageReveal — a photograph is wiped open while it settles from a slow zoom
 *
 * Every one of them honours prefers-reduced-motion by rendering the final
 * state immediately rather than by disappearing.
 */

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A fixed set of motion elements, resolved at module scope.
 *
 * These must NOT be built with motion.create() during render: that returns a
 * new component type on every pass, which React treats as a different
 * component and remounts — resetting state and replaying entrance animations
 * on every parent update. A static map keeps each type stable and lets the
 * compiler check the tag names.
 */
const TAGS = {
  div: motion.div,
  li: motion.li,
  span: motion.span,
  p: motion.p,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
  figure: motion.figure,
} as const;

export type MotionTag = keyof typeof TAGS;

/** Shared viewport trigger: fire a little before the element is fully in view. */
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/* -------------------------------------------------------------------------- */
/*  FadeUp                                                                     */
/* -------------------------------------------------------------------------- */

type FadeUpProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Travel distance in px. Keep it small — luxury moves less. */
  y?: number;
  as?: MotionTag;
};

export function FadeUp({
  children,
  className,
  delay = 0,
  y = 22,
  as: Tag = "div",
}: FadeUpProps) {
  const reduced = useReducedMotion();
  const Motion = TAGS[Tag];

  return (
    <Motion
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.75, ease: EASE, delay }}
    >
      {children}
    </Motion>
  );
}

/* -------------------------------------------------------------------------- */
/*  Stagger                                                                    */
/* -------------------------------------------------------------------------- */

const staggerParent: Variants = {
  hidden: {},
  shown: (stagger: number = 0.08) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
};

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Stagger({
  children,
  className,
  stagger = 0.08,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: MotionTag;
}) {
  const reduced = useReducedMotion();
  const Motion = TAGS[Tag];

  return (
    <Motion
      className={className}
      variants={staggerParent}
      custom={stagger}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "shown"}
      viewport={VIEWPORT}
    >
      {children}
    </Motion>
  );
}

export function StaggerItem({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: MotionTag;
}) {
  const Motion = TAGS[Tag];
  return (
    <Motion className={className} variants={staggerChild}>
      {children}
    </Motion>
  );
}

/* -------------------------------------------------------------------------- */
/*  RuleWipe — a hairline that draws itself in from the left                   */
/* -------------------------------------------------------------------------- */

/**
 * Used on every section masthead. It is the smallest gesture on the site and
 * the one that does the most work: it tells you a new chapter has started
 * before you have read a word of it.
 */
export function RuleWipe({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.span
      aria-hidden
      className={cn(
        "block h-px w-full origin-left bg-[color:var(--color-rule)]",
        className,
      )}
      initial={reduced ? false : { scaleX: 0 }}
      whileInView={reduced ? undefined : { scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, ease: EASE }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  LineReveal — type slides up out of a mask                                  */
/* -------------------------------------------------------------------------- */

/**
 * Callers pass one <LineReveal> per visual line. Splitting a paragraph into
 * lines automatically requires measuring after layout, which causes a flash
 * and breaks when a font swaps — so we keep the line breaks authored.
 */
export function LineReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <span className={cn("block", className)}>{children}</span>;

  return (
    // The mask has to be taller than the line box or `overflow-hidden` clips
    // the descenders — the display faces run at line-height 0.92–0.96, which
    // is tighter than the font's own content area. The negative margin gives
    // the extra height back to the layout so the leading does not change.
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.18em]">
      <motion.span
        className={cn("block", className)}
        initial={{ y: "105%" }}
        whileInView={{ y: "0%" }}
        viewport={VIEWPORT}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  ImageReveal — clip wipe + slow settle                                      */
/* -------------------------------------------------------------------------- */

export function ImageReveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "left";
}) {
  const reduced = useReducedMotion();

  const hidden =
    from === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      <motion.div
        className="relative h-full w-full"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.4, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Parallax — restrained vertical drift                                       */
/* -------------------------------------------------------------------------- */

export function Parallax({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const smooth = useSpring(y, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="relative h-full w-full"
        style={reduced ? undefined : { y: smooth }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Counter — counts once, on entry                                            */
/* -------------------------------------------------------------------------- */

export function Counter({
  to,
  duration = 1600,
  className,
}: {
  to: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      // quartic ease-out: fast commitment, long settle
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(to * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration, reduced]);

  // Reduced motion skips the ramp entirely — derived, not set from an effect.
  // Locale is pinned so the server and client render identical markup.
  const display = Math.round(reduced ? to : value).toLocaleString("en-IN");

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {display}
    </span>
  );
}
