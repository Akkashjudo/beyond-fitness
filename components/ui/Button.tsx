import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "chalk" | "outline" | "ghost";
type Size = "md" | "lg";

/**
 * One button system for the whole site. Four variants, two sizes — every
 * control on the page resolves to one of these, which is what the audit
 * found missing: the old build had pill CTAs, square CTAs and bare links all
 * doing the same job.
 *
 * Every size clears a 44px touch target.
 */
const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[3px] " +
  "font-sans font-semibold tracking-[-0.005em] transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "select-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.8125rem]",
  lg: "min-h-[3.25rem] px-7 text-[0.875rem]",
};

/** Hover is a colour sweep rising from the bottom edge — no scale, no glow. */
const variants: Record<Variant, { shell: string; sweep: string }> = {
  primary: {
    shell: "bg-pink text-white hover:text-void",
    sweep: "bg-white",
  },
  chalk: {
    shell: "bg-paper text-void hover:text-white",
    sweep: "bg-pink",
  },
  outline: {
    shell:
      "border border-[color:var(--color-rule-strong)] text-paper hover:border-paper hover:text-void",
    sweep: "bg-paper",
  },
  ghost: {
    shell: "px-0 text-paper hover:text-pink",
    sweep: "hidden",
  },
};

type OwnProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
};

type AnchorProps = OwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof OwnProps> & { href: string };
type ButtonProps = OwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof OwnProps> & { href?: never };

export function Button(props: AnchorProps | ButtonProps) {
  const {
    children,
    variant = "primary",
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
          "absolute inset-0 -z-0 origin-bottom scale-y-0 transition-transform duration-400",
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
            className="size-[1.05em] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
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
