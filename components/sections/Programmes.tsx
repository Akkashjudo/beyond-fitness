"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { programmes } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

/**
 * Programmes, presented two different ways rather than one compromise.
 *
 * Desktop is a hover-driven index: names hold the left column, the photograph
 * and detail on the right respond. Pointer, keyboard focus and click all
 * drive the same state, so it is fully operable without a mouse. This is
 * deliberately not a nine-card grid — nine near-identical cards is the single
 * most template-looking pattern a services section can have.
 *
 * Each entry leads with who it is for, which is what makes nine programmes
 * read as nine distinct answers rather than nine paraphrases.
 */
export function Programmes() {
  const [active, setActive] = useState(0);
  const items = programmes.items;
  const current = items[active];

  return (
    <section id="programmes" className="section-y bg-ink">
      <div className="shell">
        <SectionHeader
          index="04"
          eyebrow={programmes.eyebrow}
          title={programmes.headline}
          lede={programmes.lede}
        />
      </div>

      {/* ---------------- Desktop ---------------------------------- */}
      <div className="shell mt-14 hidden lg:block">
        <div className="grid grid-cols-12 gap-x-16">
          <ul className="col-span-6">
            {items.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-current={active === i}
                  className="group relative flex w-full items-center gap-5 border-t border-[color:var(--color-rule-soft)] py-5 text-left"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-0 h-px w-full origin-left bg-pink transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === i ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  <span
                    className={cn(
                      "figure-text w-7 shrink-0 text-[0.9375rem] transition-colors duration-400",
                      active === i ? "text-pink" : "text-dim",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "display block text-[length:var(--step-h3)] transition-all duration-400",
                        active === i
                          ? "translate-x-1 text-chalk"
                          : "translate-x-0 text-paper/45",
                      )}
                    >
                      {item.title}
                    </span>
                  </span>

                  <ArrowUpRight
                    aria-hidden
                    className={cn(
                      "size-4 shrink-0 transition-all duration-400",
                      active === i
                        ? "translate-x-0 text-pink opacity-100"
                        : "-translate-x-2 opacity-0",
                    )}
                  />
                </button>
              </li>
            ))}
            <li className="border-t border-[color:var(--color-rule-soft)]" />
          </ul>

          <div className="col-span-6">
            <div className="sticky top-[calc(var(--header-h)+2.5rem)]">
              {/* 3:2 matches the source frames exactly, so the panel crops
                  nothing at all. */}
              <div className="relative aspect-[3/2] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon">
                {items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={active !== i}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 1px, 46vw"
                      className={cn(
                        "object-cover",
                        item.image.includes("founder")
                          ? "[object-position:50%_20%]"
                          : "[object-position:50%_50%]",
                      )}
                    />
                  </motion.div>
                ))}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/55 to-transparent"
                />
              </div>

              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6"
              >
                <p className="label text-pink">
                  {"featured" in current && current.featured
                    ? "Flagship programme"
                    : "For"}
                </p>
                <p className="mt-2.5 text-[1.0625rem] text-chalk">
                  {current.audience}
                </p>
                <p className="mt-3 max-w-[48ch] text-ash">{current.summary}</p>
                <div className="mt-6">
                  <Button href="#contact" variant="outline" arrow>
                    Enquire about this
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Mobile / tablet --------------------------- */}
      <FadeUp className="mt-10 lg:hidden">
        <ul
          className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2"
          style={{ scrollPaddingInline: "var(--gutter)" }}
        >
          {items.map((item, i) => (
            <li
              key={item.title}
              className="w-[80vw] max-w-[22rem] shrink-0 snap-start sm:w-[48vw]"
            >
              <article className="panel flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 80vw, 48vw"
                    className={cn(
                      "object-cover",
                      item.image.includes("founder")
                        ? "[object-position:50%_20%]"
                        : "[object-position:50%_50%]",
                    )}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="label text-pink">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-2.5 text-[length:var(--step-h3)] text-chalk">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] text-paper">
                    {item.audience}
                  </p>
                  <p className="mt-2.5 text-[0.9375rem] text-ash">
                    {item.summary}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4 px-[var(--gutter)]">
          <p className="label text-dim">Swipe for more →</p>
          <Button href="#contact" variant="outline">
            Enquire
          </Button>
        </div>
      </FadeUp>
    </section>
  );
}
