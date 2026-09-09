import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "ghost" | "solid-on-ink" | "outline-on-ink";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[2px] " +
  "font-medium tracking-[-0.01em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "select-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.8125rem]",
  lg: "min-h-[3.25rem] px-7 text-[0.875rem]",
};

/**
 * Hover is a colour sweep that rises from the bottom edge, not a scale or a
 * glow. The sweep is a pseudo-sibling <span> so it can be clipped by the
 * button's own overflow without touching the label.
 */
const variants: Record<Variant, { shell: string; sweep: string }> = {
  solid: {
    shell: "bg-ink text-on-ink hover:text-white",
    sweep: "bg-crimson",
  },
  outline: {
    shell:
      "border border-[color:var(--color-rule)] text-ink hover:text-on-ink hover:border-ink",
    sweep: "bg-ink",
  },
  ghost: {
    shell: "text-ink hover:text-crimson px-0",
    sweep: "hidden",
  },
  "solid-on-ink": {
    shell: "bg-bone text-ink hover:text-white",
    sweep: "bg-crimson",
  },
  "outline-on-ink": {
    shell:
      "border border-[rgba(242,239,233,0.32)] text-on-ink hover:text-ink hover:border-bone",
    sweep: "bg-bone",
  },
};

type OwnProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show the trailing arrow that nudges right on hover. */
  arrow?: boolean;
};

type AnchorProps = OwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof OwnProps> & { href: string };
type ButtonProps = OwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof OwnProps> & { href?: never };

export function Button(props: AnchorProps | ButtonProps) {
  const {
    children,
    variant = "solid",
    size = "md",
    className,
    arrow = false,
    ...rest
  } = props;

  const v = variants[variant];

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-0 origin-bottom scale-y-0 transition-transform duration-500",
          "ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-y-100",
          "group-focus-visible/btn:scale-y-100",
          v.sweep,
        )}
      />
      <span className="relative z-1 inline-flex items-center gap-2.5">
        {children}
        {arrow ? (
          <ArrowRight
            aria-hidden
            className="size-[1.05em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
          />
        ) : null}
      </span>
    </>
  );

  const classes = cn(base, sizes[size], v.shell, className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as ComponentPropsWithoutRef<"a">;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {inner}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ComponentPropsWithoutRef<"button">)}
    >
      {inner}
    </button>
  );
}
