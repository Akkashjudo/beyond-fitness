"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * A 2px pink reading indicator across the top of the viewport.
 *
 * Sits above the header so it reads as a property of the page rather than of
 * the nav. It is decorative and derived entirely from scroll position, so it
 * is hidden from assistive tech — a screen reader already knows where it is.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[110] h-0.5 origin-left bg-pink"
    />
  );
}
