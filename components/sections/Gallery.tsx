"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { facilityGallery } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion";
import { Lightbox } from "@/components/ui/Lightbox";

/**
 * The facility gallery: one horizontal rail at every breakpoint.
 *
 * It bleeds off the right edge on desktop so the page reads as a spread that
 * continues past the fold, and it is a native snap-scroller on touch. Card
 * widths alternate so the rail has rhythm instead of reading as a row of
 * equal tiles.
 *
 * Each frame is a real <button> that opens the full-screen viewer — which
 * also means the rail is operable from the keyboard, and tabbing through it
 * scrolls it, with no custom key handling.
 */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <FadeUp className="mt-14 lg:mt-20">
        <ul
          className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:gap-6"
          style={{
            paddingInline: "var(--gutter)",
            scrollPaddingInline: "var(--gutter)",
          }}
        >
          {facilityGallery.map((shot, i) => (
            <li
              key={shot.src + shot.caption}
              className={cn(
                "shrink-0 snap-start",
                // alternating widths give the rail a cadence
                i % 3 === 1
                  ? "w-[72vw] max-w-[26rem] md:w-[30rem] md:max-w-none"
                  : "w-[84vw] max-w-[32rem] md:w-[38rem] md:max-w-none",
              )}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-left"
                aria-label={`Open ${shot.caption} full screen`}
              >
                <div
                  className={cn(
                    "relative overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon",
                    i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 90vw, 1100px"
                    style={{ objectPosition: shot.position }}
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-void/0 transition-colors duration-500 group-hover:bg-void/25"
                  />
                  {/* Expand affordance — always present on touch, where
                      there is no hover to reveal it. */}
                  <span
                    aria-hidden
                    className="absolute top-4 right-4 flex size-9 items-center justify-center border border-[color:var(--color-rule-strong)] bg-void/60 text-paper opacity-100 backdrop-blur-sm transition-all duration-400 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="size-3.5" />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="text-[0.9375rem] text-chalk transition-colors duration-300 group-hover:text-pink">
                    {shot.caption}
                  </span>
                  <span className="eyebrow shrink-0 text-dim">
                    {shot.label}
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </FadeUp>

      <Lightbox
        shots={facilityGallery}
        index={open}
        onClose={() => setOpen(null)}
        onNavigate={setOpen}
      />
    </>
  );
}
