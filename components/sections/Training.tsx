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
 * Mobile gets a snap rail — image-led cards you swipe, which reads far better
 * on a phone than nine collapsed rows.
 */
export function Training() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="training" className="section-y bg-linen">
      <div className="shell">
        <SectionHeader
          index="04"
          eyebrow="Training"
          title={["Training that adapts", "to the person doing it."]}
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
                  className={cn(
                    "group flex w-full items-center gap-5 border-t border-[color:var(--color-rule)] py-5 text-left",
                    "transition-colors duration-400",
                  )}
                >
                  <span
                    className={cn(
                      "eyebrow w-6 shrink-0 transition-colors duration-400",
                      active === i ? "text-crimson" : "text-faint",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={cn(
                      "display flex-1 text-[length:var(--step-h3)] transition-all duration-400",
                      active === i
                        ? "translate-x-1.5 text-ink"
                        : "translate-x-0 text-ink/60",
                    )}
                  >
                    {service.title}
                  </span>

                  <ArrowUpRight
                    aria-hidden
                    className={cn(
                      "size-4 shrink-0 transition-all duration-400",
                      active === i
                        ? "translate-x-0 text-crimson opacity-100"
                        : "-translate-x-2 opacity-0",
                    )}
                  />
                </button>
              </li>
            ))}
            <li className="border-t border-[color:var(--color-rule)]" />
          </ul>

          <div className="col-span-6">
            <div className="sticky top-[calc(var(--header-h)+2.5rem)]">
              <div className="relative aspect-[5/4] overflow-hidden bg-bone">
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
              </div>

              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6"
              >
                {"featured" in current && current.featured ? (
                  <p className="eyebrow mb-3 text-crimson">Flagship programme</p>
                ) : null}
                <p className="max-w-[46ch] text-body/90">{current.summary}</p>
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
              <div className="relative aspect-[4/3] overflow-hidden bg-bone">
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
              </div>
              <p className="eyebrow mt-4 text-crimson">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display mt-2 text-[length:var(--step-h3)] text-ink">
                {service.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-mute">{service.summary}</p>
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-5 px-[var(--gutter)] text-faint">
          Swipe for more →
        </p>
      </FadeUp>
    </section>
  );
}
