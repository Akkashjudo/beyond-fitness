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
 * Each frame is a real <button> that opens the full-screen viewer, so the
 * rail is operable from the keyboard — tabbing through it scrolls it, with
 * no custom key handling.
 */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <FadeUp className="mt-12 lg:mt-16">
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
              className="shrink-0 snap-start"
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-left"
                aria-label={`Open ${shot.caption} full screen`}
              >
                {/* Every card is the SAME HEIGHT and takes the width its own
                    aspect ratio implies — so a portrait frame is simply a
                    narrower card, not a taller one. Sizing the other way
                    round left the rail as tall as its tallest card and put a
                    200px hole under every shorter one. */}
                <div
                  className={cn(
                    "relative h-[54vw] max-h-[17rem] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon md:h-[22rem] md:max-h-none",
                    "portrait" in shot && shot.portrait
                      ? "aspect-[4/5]"
                      : "aspect-[3/2]",
                  )}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 81vw, 33rem"
                    quality={82}
                    style={{ objectPosition: shot.position }}
                    className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-void/0 transition-colors duration-500 group-hover:bg-void/20"
                  />

                  <span
                    aria-hidden
                    className="absolute top-4 right-4 flex size-9 items-center justify-center border border-[color:var(--color-rule-strong)] bg-void/60 text-paper opacity-100 backdrop-blur-sm transition-opacity duration-400 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="size-3.5" />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="text-[0.9375rem] text-chalk transition-colors duration-300 group-hover:text-pink">
                    {shot.caption}
                  </span>
                  <span className="label shrink-0 text-dim">{shot.label}</span>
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
