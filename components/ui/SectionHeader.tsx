import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FadeUp, LineReveal, RuleWipe } from "@/components/motion";

/**
 * The recurring section masthead: a hairline rule that draws itself in, a
 * small label in the left margin, the headline, and an optional lede in the
 * right column.
 *
 * The rule plus margin label is what keeps the page reading as a document
 * rather than a stack of centred hero blocks.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  className,
  align = "split",
}: {
  index?: string;
  eyebrow: string;
  /** One entry per visual line; each reveals in sequence. */
  title: readonly ReactNode[];
  lede?: ReactNode;
  className?: string;
  align?: "split" | "stack";
}) {
  return (
    <div className={className}>
      <RuleWipe />

      <div
        className={cn(
          "grid gap-x-12 gap-y-5 pt-6 md:pt-8",
          align === "split" ? "lg:grid-cols-12" : null,
        )}
      >
        <FadeUp
          y={10}
          className={cn(
            "label flex items-center gap-3 text-dim",
            align === "split" && "lg:col-span-12",
          )}
        >
          {index ? <span className="text-pink">{index}</span> : null}
          <span>{eyebrow}</span>
        </FadeUp>

        <h2
          className={cn(
            "display text-[length:var(--step-h2)] text-chalk",
            align === "split" ? "lg:col-span-7" : "max-w-[20ch]",
          )}
        >
          {title.map((line, i) => (
            <LineReveal key={i} delay={i * 0.07}>
              {line}
            </LineReveal>
          ))}
        </h2>

        {lede ? (
          <FadeUp
            delay={0.12}
            className={cn(
              "lede",
              align === "split" &&
                "lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-1",
            )}
          >
            {lede}
          </FadeUp>
        ) : null}
      </div>
    </div>
  );
}
