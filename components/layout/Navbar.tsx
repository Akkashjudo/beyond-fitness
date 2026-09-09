"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * Sits transparently over the dark hero, then resolves into a bone header
 * with a hairline underline once the hero is behind you.
 *
 * The colour change rides on `currentColor`, so the monogram, the links and
 * the burger all transition together rather than as separate animations.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 72);
  });

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-100 h-[var(--header-h)]",
          "transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "border-b border-[color:var(--color-rule)] bg-bone text-ink"
            : "border-b border-transparent text-on-ink",
          // While the panel is open the header sits on ink regardless of scroll
          open && "!border-transparent !bg-transparent !text-on-ink",
        )}
      >
        <div className="shell-wide flex h-full items-center justify-between gap-6">
          <a href="#top" className="shrink-0">
            <Wordmark label="Beyond Fitness — back to top" />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-rule text-[0.8125rem] tracking-[-0.005em] opacity-80 transition-opacity duration-300 hover:opacity-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href="#contact"
              variant={scrolled ? "solid" : "outline-on-ink"}
              className="hidden lg:inline-flex"
              arrow
            >
              Book a Consultation
            </Button>

            {/* One control for both states — the two rules rotate into an X
                rather than the panel mounting a second close button. */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-2 flex size-11 items-center justify-center lg:hidden"
            >
              <span className="relative block h-[11px] w-5">
                <span
                  className={cn(
                    "absolute left-0 block h-px w-full bg-current transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    open ? "top-[5px] rotate-45" : "top-0 rotate-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-px w-full bg-current transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    open ? "top-[5px] -rotate-45" : "top-[10px] rotate-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
