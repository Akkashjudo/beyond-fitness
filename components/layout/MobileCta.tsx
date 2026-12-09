"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { contact, site } from "@/lib/site";

/**
 * A single thin action bar, phones only.
 *
 * Visible only in the middle of the page: it stays out of the way over the
 * hero, and retracts for good once the contact section comes into range —
 * past that point it would be covering the form it points at, and then the
 * footer. The rule is positional rather than an IntersectionObserver on
 * #contact, because an observer stops matching once that section scrolls
 * past, which made the bar pop back up over the footer.
 */
export function MobileCta() {
  const [show, setShow] = useState(false);
  const contactTop = useRef<number>(Number.POSITIVE_INFINITY);
  const { scrollY } = useScroll();

  const measure = useCallback(() => {
    const el = document.getElementById("contact");
    contactTop.current = el
      ? el.getBoundingClientRect().top + window.scrollY
      : Number.POSITIVE_INFINITY;
  }, []);

  useEffect(() => {
    measure();
    // Lazy images and font swaps change the page height after mount.
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const evaluate = useCallback((y: number) => {
    const pastHero = y > 640;
    // Hide as soon as the bottom of the viewport reaches the contact section.
    const reachedContact = y + window.innerHeight > contactTop.current + 240;
    setShow(pastHero && !reachedContact);
  }, []);

  useMotionValueEvent(scrollY, "change", evaluate);

  // Cover a load that restores a previous scroll position.
  useEffect(() => {
    evaluate(window.scrollY);
  }, [evaluate]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-80 border-t border-[color:var(--color-rule-soft)] bg-void/95 backdrop-blur-xl lg:hidden"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-stretch gap-3 px-[var(--gutter)] py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <a
              href="#contact"
              className="flex min-h-12 flex-1 items-center justify-center rounded-[2px] bg-pink px-5 text-[0.8125rem] font-medium text-white"
            >
              Book Your Consultation
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${site.name} on WhatsApp`}
              className="flex min-h-12 w-12 shrink-0 items-center justify-center rounded-[2px] border border-[color:var(--color-rule)] text-paper"
            >
              <MessageCircle aria-hidden className="size-[1.125rem]" />
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
