"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * Sits transparently over the hero, then condenses into a blurred void bar
 * with a hairline underline once the hero is behind you.
 *
 * The link that corresponds to the section you are currently reading carries
 * a pink underline that slides between items — it is a `layoutId`, so motion
 * animates the travel rather than cross-fading two separate rules.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 72);
    // The observer below only ever SETS an active section — it has nothing to
    // report while you are on the hero, which would otherwise leave whichever
    // section was last read underlined at the top of the page.
    if (y < 200) setActive(null);
  });

  // Which section is currently crossing the upper third of the viewport.
  useEffect(() => {
    const targets = nav
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(`#${hit.target.id}`);
      },
      // A thin band near the top: whatever crosses it is what you are reading.
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.25, 1] },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-100 h-[var(--header-h)]",
          "transition-[background-color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "border-b border-[color:var(--color-rule-soft)] bg-void/80 backdrop-blur-xl"
            : "border-b border-transparent",
          // While the panel is open the header sits on the panel's own ink
          open && "!border-transparent !bg-transparent !backdrop-blur-none",
        )}
      >
        <div className="shell-wide flex h-full items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 text-pink transition-opacity duration-300 hover:opacity-85"
          >
            <Wordmark
              label="Beyond Limit — back to top"
              className="text-pink"
            />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href} className="relative">
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "block py-2 text-[0.8125rem] tracking-[-0.005em] transition-colors duration-300",
                        isActive
                          ? "text-chalk"
                          : "text-paper/65 hover:text-paper",
                      )}
                    >
                      {item.label}
                    </a>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute -bottom-0.5 left-0 h-px w-full bg-pink"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href="#contact"
              variant={scrolled ? "primary" : "outline"}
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
              className="-mr-2 flex size-11 items-center justify-center text-paper lg:hidden"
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
