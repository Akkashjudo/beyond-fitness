"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { hero } from "@/lib/site";

/**
 * The opening stage: one photograph, held, and one argument beside it.
 *
 * WHY THIS IS NOT A FULL-BLEED PHOTO WITH TEXT ON TOP
 * Every frame we have of this facility is a dark interior. Laying type across
 * one of them means stacking scrims until the mid-tones are gone — which is
 * exactly how a good photograph ends up looking like a cheap stock header.
 * So the photograph is given its own territory and dissolved into the page at
 * its boundary (`hero-fade`, a mask rather than an overlay). What is left of
 * the frame is the frame, at full strength; the type sits on the page's own
 * black. The only overlay anywhere is a short wash under the header, where
 * the ceiling lights would otherwise take the nav links down to ~2:1.
 *
 * ART DIRECTION, NOT A CROP
 * A 3:2 interior squeezed into a phone's 9:19 viewport is a 60% amputation —
 * that is what made the old mobile hero unreadable. Two crops are cut from
 * the same original instead: a near-square one that holds the right of the
 * stage on desktop, and a portrait one for the frame that caps it on phones.
 * `next/image` cannot art-direct (no `media`), so this is a hand-built
 * `<picture>`: AVIF, then WebP, then a JPEG floor, three widths each. Exactly
 * one file is fetched, the preload scanner finds it in the initial HTML, and
 * nothing waits on hydration.
 *
 * The entrance is CSS (`.rise` / `.unmask`), not the motion runtime: the hero
 * carries the LCP text and the primary CTA, and neither should wait on — or
 * be hidden by — client JS. Motion drives only the scroll-linked parallax,
 * which is inherently a JS concern and degrades to nothing.
 */

/** Below `md` the portrait crop; from `md` the wide one. */
const TALL = "/media/hero-tall";
const WIDE = "/media/hero-wide";
const WIDE_FROM = "(min-width: 768px)";

const set = (base: string, ext: string, widths: number[]) =>
  widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");

/**
 * Desktop holds the photograph in a ~55% column, so asking for 56vw rather
 * than 100vw is worth close to half the bytes on a wide screen.
 */
const WIDE_SIZES = "(min-width: 1024px) 54vw, 100vw";
const WIDE_W = [640, 820, 1006];
const TALL_W = [640, 780, 918];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

  return (
    <section
      id="top"
      ref={ref}
      // `--hero-frame` keeps the phone layout honest: the frame's height and
      // the type's top padding are one number, so the headline always lands
      // the same distance into the dissolve no matter how tall the handset.
      style={{ "--hero-frame": "max(17rem, 44svh)" } as CSSProperties}
      className="grain relative isolate flex min-h-[max(36rem,86svh)] items-center overflow-hidden bg-void lg:min-h-[92svh]"
    >
      <div className="hero-fade absolute inset-x-0 top-0 -z-20 h-[var(--hero-frame)] overflow-hidden lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[54%]">
        <motion.div
          className="absolute inset-0"
          style={reduced ? undefined : { y: imageY }}
        >
          <picture>
            <source
              media={WIDE_FROM}
              type="image/avif"
              srcSet={set(WIDE, "avif", WIDE_W)}
              sizes={WIDE_SIZES}
            />
            <source
              media={WIDE_FROM}
              type="image/webp"
              srcSet={set(WIDE, "webp", WIDE_W)}
              sizes={WIDE_SIZES}
            />
            <source media={WIDE_FROM} srcSet={`${WIDE}.jpg`} />
            <source
              type="image/avif"
              srcSet={set(TALL, "avif", TALL_W)}
              sizes="100vw"
            />
            <source
              type="image/webp"
              srcSet={set(TALL, "webp", TALL_W)}
              sizes="100vw"
            />
            {/* A bare <img> rather than next/image: art direction needs
                <source media>, which next/image has no way to express. The
                assets are pre-encoded (AVIF/WebP/JPEG, three widths each), so
                nothing is lost by opting out — and `no-img-element` does not
                fire inside a <picture>, which is the sanctioned escape. */}
            <img
              src={`${TALL}.jpg`}
              alt="The cable station, weight-plate storage and lit concrete column on the main floor at Beyond Limit, Nungambakkam"
              width={918}
              height={1080}
              fetchPriority="high"
              decoding="async"
              className="size-full scale-[1.04] object-cover [object-position:52%_44%] md:[object-position:50%_46%] lg:[object-position:50%_52%]"
            />
          </picture>
        </motion.div>
      </div>

      {/* The one overlay on the page, and only where it earns its place:
          the nav sits over the ceiling light strips at the top of the frame. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[max(8rem,16svh)] bg-gradient-to-b from-void/90 via-void/40 to-transparent lg:h-[max(9.5rem,19svh)] lg:from-void/88 lg:via-void/45"
      />

      <motion.div
        className="shell-wide relative w-full pt-[calc(var(--hero-frame)-3.5rem)] pb-14 lg:py-[calc(var(--header-h)+2rem)] lg:pb-36"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-[36rem] lg:max-w-[32rem] xl:max-w-[38rem] 2xl:max-w-[40rem]">
          <p
            className="rise label flex items-center gap-3 text-ash"
            style={d(60)}
          >
            <span className="inline-block size-1.5 shrink-0 rotate-45 bg-pink" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="display-hero mt-6 text-[length:var(--step-hero)] text-chalk lg:mt-7">
            {hero.headline.map((line, i) => (
              <span
                key={line}
                className="-mb-[0.14em] block overflow-hidden pb-[0.18em]"
              >
                <span className="unmask block" style={d(130 + i * 80)}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="rise mt-6 max-w-[46ch] text-[length:var(--step-lede)] leading-[1.6] text-ash lg:mt-7"
            style={d(300)}
          >
            {hero.description}
          </p>

          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-10"
            style={d(370)}
          >
            <Button href="#contact" variant="primary" size="lg" arrow>
              {hero.primaryCta}
            </Button>
            <Button href="#approach" variant="outline" size="lg">
              {hero.secondaryCta}
            </Button>
          </div>

          {/* On phones the facts stay with the argument. From `lg` they move
              out to the baseline below, where they run the full width of the
              stage instead of wrapping inside a 27rem column. */}
          <Facts className="mt-10 lg:hidden" delay={440} />
        </div>
      </motion.div>

      {/* No `aria-hidden` here: at `lg` the copy inside the type column is
          `display: none` and already out of the tree, so this is the only
          exposed one. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden lg:block">
        <div className="shell-wide pb-8">
          <Facts delay={520} />
        </div>
      </div>
    </section>
  );
}

/**
 * The three facts as annotation on a rule, not as cards. Rendered twice —
 * once inside the type column for phones, once across the baseline from `lg`
 * — and only ever one of them is visible.
 */
function Facts({ className = "", delay }: { className?: string; delay: number }) {
  return (
    <dl
      className={`rise flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t border-[color:var(--color-rule)] pt-5 lg:gap-x-16 ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {hero.facts.map((fact) => (
        <div key={fact.label} className="flex items-baseline gap-2.5">
          <dt className="sr-only">{fact.label}</dt>
          <dd className="flex items-baseline gap-2.5">
            <span className="figure-text text-[1.0625rem] text-chalk">
              {fact.value}
              {fact.unit ? (
                <span className="ml-1 text-[0.8125rem] font-medium text-ash">
                  {fact.unit}
                </span>
              ) : null}
            </span>
            <span className="label text-dim">{fact.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
