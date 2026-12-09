"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { contact, nav, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-viewport panel that wipes down from under the header.
 *
 * It deliberately renders NO header of its own — the real <Navbar> stays
 * mounted above it and its burger morphs into the close control, so there is
 * only ever one wordmark and one button on screen.
 */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock the page behind the panel without letting the layout jump when the
  // scrollbar disappears.
  useEffect(() => {
    if (!open) return;

    const { body, documentElement } = document;
    const barWidth = window.innerWidth - documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (barWidth > 0) body.style.paddingRight = `${barWidth}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    // The panel is `lg:hidden`. If the viewport grows past that breakpoint
    // while it is open — a rotation, a resized window, a desktop sidebar
    // collapsing — it stops being painted but stays mounted, leaving the page
    // scroll-locked behind an invisible overlay. Close it at the breakpoint.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) onClose();
    };
    desktop.addEventListener("change", onBreakpoint);

    panelRef.current?.focus();

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          tabIndex={-1}
          className="fixed inset-0 z-90 flex flex-col bg-void outline-none lg:hidden"
          initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-2/3"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 70% 0%, rgba(255,26,110,0.16), transparent 70%)",
            }}
          />

          <nav
            aria-label="Mobile"
            className="relative flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-[var(--gutter)] pt-[var(--header-h)]"
          >
            <ul>
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="border-b border-[color:var(--color-rule-soft)] last:border-b-0"
                >
                  <motion.a
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 py-3.5 sm:py-5"
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: EASE,
                      delay: reduced ? 0 : 0.2 + i * 0.06,
                    }}
                  >
                    <span className="label w-6 shrink-0 text-pink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-[clamp(1.875rem,10vw,2.75rem)] text-chalk transition-colors duration-300 group-hover:text-pink">
                      {item.label}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="relative shrink-0 space-y-3 border-t border-[color:var(--color-rule-soft)] px-[var(--gutter)] pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: reduced ? 0 : 0.46 }}
          >
            <Button
              href="#contact"
              onClick={onClose}
              variant="primary"
              size="lg"
              arrow
              className="w-full"
            >
              Book Your Consultation
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button href={contact.phoneHref} variant="outline">
                <Phone aria-hidden className="size-4" />
                Call
              </Button>
              <Button
                href={contact.whatsappHref}
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden className="size-4" />
                WhatsApp
              </Button>
            </div>
            <p className="pt-1 text-center text-[0.75rem] text-dim">
              {site.name} — {site.tagline} · {contact.address.city}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
