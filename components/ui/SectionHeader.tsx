import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FadeUp, LineReveal } from "@/components/motion";

/**
 * The recurring section masthead: a hairline rule, a numbered mono label
 * pinned to the left margin, an editorial serif headline, and an optional
 * lede set in the right column.
 *
 * The rule + margin label is what keeps the page reading as a document rather
 * than a stack of centred hero blocks.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  onInk = false,
  className,
  align = "split",
}: {
  index?: string;
  eyebrow: string;
  /** Pass an array to author the line breaks; each line reveals in sequence. */
  title: string[];
  lede?: ReactNode;
  onInk?: boolean;
  className?: string;
  align?: "split" | "stack";
}) {
  return (
    <div
      className={cn(
        "border-t pt-6 md:pt-8",
        onInk
          ? "border-[color:var(--color-rule-ink)]"
          : "border-[color:var(--color-rule)]",
        className,
      )}
    >
      <div
        className={cn(
          "grid gap-x-10 gap-y-6",
          align === "split"
            ? "lg:grid-cols-12"
            : "lg:grid-cols-[auto_1fr] lg:items-baseline",
        )}
      >
        {/* Margin label */}
        <FadeUp
          y={12}
          className={cn(
            "eyebrow flex items-center gap-3",
            onInk ? "text-on-ink-mute" : "text-faint",
            align === "split" && "lg:col-span-12",
          )}
        >
          {index ? (
            <span className={onInk ? "text-crimson-lift" : "text-crimson"}>
              {index}
            </span>
          ) : null}
          <span>{eyebrow}</span>
        </FadeUp>

        {/* Headline */}
        <h2
          className={cn(
            "display text-[length:var(--step-h2)]",
            onInk ? "text-on-ink" : "text-ink",
            align === "split" ? "lg:col-span-7" : "max-w-[18ch]",
          )}
        >
          {title.map((line, i) => (
            <LineReveal key={line} delay={i * 0.08}>
              {line}
            </LineReveal>
          ))}
        </h2>

        {/* Lede */}
        {lede ? (
          <FadeUp
            delay={0.15}
            className={cn(
              "lede",
              onInk && "text-on-ink-mute",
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
