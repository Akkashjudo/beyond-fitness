"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * Services, presented two different ways rather than one compromise.
 *
 * Desktop gets a hover-driven index: the names hold the left column, and the
 * photograph and description on the right respond. Pointer, keyboard focus
 * and click all drive the same state, so it is operable without a mouse.
 *
 * Mobile gets a snap rail of image-led cards, which reads far better on a
 * phone than nine collapsed rows.
 */
export function Training() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="training" className="section-y bg-ink">
      <div className="shell">
        <SectionHeader
          index="04"
          eyebrow="Training"
          title={[
            "Training that adapts",
            <>
              to the <span className="editorial text-pink">person</span> doing
              it.
            </>,
          ]}
          lede="Every discipline runs under the same clinical oversight — training, nutrition and recovery move as one programme."
        />
      </div>

      {/* ---------------- Desktop: index + panel ------------------------- */}
      <div className="shell mt-16 hidden lg:block">
        <div className="grid grid-cols-12 gap-x-14">
          <ul className="col-span-6">
            {services.map((service, i) => (
              <li key={service.title}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-current={active === i}
                  className="group relative flex w-full items-center gap-5 border-t border-[color:var(--color-rule-soft)] py-5 text-left"
                >
                  {/* pink rule grows across the active row */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-0 h-px w-full origin-left bg-pink transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === i ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  <span
                    className={cn(
                      "eyebrow w-6 shrink-0 transition-colors duration-400",
                      active === i ? "text-pink" : "text-dim",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={cn(
                      "display flex-1 text-[length:var(--step-h3)] transition-all duration-400",
                      active === i
                        ? "translate-x-1.5 text-chalk"
                        : "translate-x-0 text-paper/45",
                    )}
                  >
                    {service.title}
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
              <div className="relative aspect-[5/4] overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon">
                {services.map((service, i) => (
                  <motion.div
                    key={service.title}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.05,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={active !== i}
                  >
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 1024px) 1px, 1200px"
                      className={cn(
                        "object-cover",
                        service.image.includes("founder")
                          ? "[object-position:58%_16%]"
                          : "[object-position:50%_50%]",
                      )}
                    />
                  </motion.div>
                ))}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/50 to-transparent"
                />
              </div>

              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6"
              >
                {"featured" in current && current.featured ? (
                  <p className="eyebrow mb-3 text-pink">Flagship programme</p>
                ) : null}
                <p className="max-w-[46ch] text-ash">{current.summary}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Mobile / tablet: snap rail ---------------------- */}
      <FadeUp className="mt-12 lg:hidden">
        <ul
          className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2"
          style={{ scrollPaddingInline: "var(--gutter)" }}
        >
          {services.map((service, i) => (
            <li
              key={service.title}
              className="w-[78vw] max-w-[22rem] shrink-0 snap-start sm:w-[52vw]"
            >
              <article className="panel h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 78vw, 52vw"
                    className={cn(
                      "object-cover",
                      service.image.includes("founder")
                        ? "[object-position:58%_16%]"
                        : "[object-position:50%_50%]",
                    )}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent"
                  />
                </div>
                <div className="p-5">
                  <p className="eyebrow text-pink">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-2.5 text-[length:var(--step-h3)] text-chalk">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] text-ash">
                    {service.summary}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-5 px-[var(--gutter)] text-dim">
          Swipe for more →
        </p>
      </FadeUp>
    </section>
  );
}
