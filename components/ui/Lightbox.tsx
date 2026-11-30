"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type LightboxShot = {
  src: string;
  alt: string;
  caption: string;
  label: string;
};

/**
 * Full-screen viewer for the facility gallery.
 *
 * Built rather than installed: it is a real `role="dialog" aria-modal`, it
 * moves focus in on open and restores it on close, it traps Tab inside the
 * three controls, and Escape / ← / → all work. Those are the parts that most
 * drop-in lightboxes get wrong, and they matter more here than any transition.
 *
 * Images are only mounted while the dialog is open, so the gallery costs
 * nothing on first load.
 *
 * It renders through a portal to <body>, and it has to: every section on the
 * page sets `isolate` so its background glow stays behind its own content,
 * and a stacking context traps any z-index declared inside it — in place, the
 * dialog's z-150 was still resolving UNDER the header's z-100.
 */
export function Lightbox({
  shots,
  index,
  onClose,
  onNavigate,
}: {
  shots: readonly LightboxShot[];
  /** null = closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);
  const open = index !== null;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      onNavigate((index + step + shots.length) % shots.length);
    },
    [index, onNavigate, shots.length],
  );

  // Scroll lock + focus, keyed ONLY on open/closed. Folding the key handler
  // in here too would re-run this on every image change — which would restore
  // focus to the gallery thumbnail mid-browse and drop the scroll lock.
  useEffect(() => {
    if (!open) return;

    restoreTo.current = document.activeElement as HTMLElement | null;

    const { body, documentElement } = document;
    const barWidth = window.innerWidth - documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    body.style.overflow = "hidden";
    if (barWidth > 0) body.style.paddingRight = `${barWidth}px`;

    panelRef.current?.querySelector("button")?.focus();

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      restoreTo.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "ArrowLeft") {
        go(-1);
      } else if (e.key === "Tab") {
        // Keep focus inside the dialog.
        const focusable =
          panelRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  const shot = index === null ? null : shots[index];

  // There is no <body> to portal into while rendering on the server. No
  // mounted flag is needed to bridge that: a portal contributes nothing to
  // the host tree, and while `index` is null AnimatePresence renders nothing
  // either — so the server output and the first client render already agree.
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {shot ? (
        // The key is not optional. Without it AnimatePresence does not track
        // this child's presence, so the exit animation runs to opacity 0 but
        // the node is never removed — leaving an invisible, full-viewport,
        // pointer-events:auto overlay that swallows every click on the page.
        <motion.div
          key="lightbox"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${shot.caption} — image ${(index ?? 0) + 1} of ${shots.length}`}
          className="fixed inset-0 z-[150] flex flex-col bg-void/96 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={(e) => {
            // Click the backdrop (never a control or the photo) to dismiss.
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* ---- Bar ------------------------------------------------- */}
          <div className="flex shrink-0 items-center justify-between gap-4 px-[var(--gutter)] py-5">
            <span className="eyebrow text-dim">
              {String((index ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(shots.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:text-pink"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>

          {/* ---- Photo ----------------------------------------------- */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-[var(--gutter)]">
            <motion.div
              key={shot.src}
              className="relative h-full w-full"
              initial={reduced ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          {/* ---- Caption + controls ---------------------------------- */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-4 px-[var(--gutter)] py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="min-w-0">
              <p className="display text-[length:var(--step-h3)] text-chalk">
                {shot.caption}
              </p>
              <p className="eyebrow mt-2 text-pink">{shot.label}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:text-pink"
              >
                <ArrowLeft aria-hidden className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="flex size-11 items-center justify-center border border-[color:var(--color-rule)] text-paper transition-colors duration-300 hover:border-pink hover:text-pink"
              >
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
