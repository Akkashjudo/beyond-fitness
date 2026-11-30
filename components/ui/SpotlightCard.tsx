"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A panel that lights where the pointer is.
 *
 * The pattern is the familiar pointer-tracked radial glow (as popularised by
 * the 21st.dev / Aceternity "spotlight card" family), rebuilt here against
 * the Beyond Limit tokens rather than installed — it is ~30 lines, needs no
 * dependency, and this version writes to CSS custom properties from a raw
 * listener instead of React state, so moving the mouse never re-renders.
 *
 * It is purely decorative: it adds no interaction, so it carries no handlers
 * a keyboard user would need, and it degrades to a plain panel on touch
 * (where there is no pointer to track) and under reduced motion.
 */
export function SpotlightCard({
  children,
  className,
  /** Softens the glow for larger surfaces. */
  radius = "22rem",
}: {
  children: ReactNode;
  className?: string;
  radius?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        // Fine pointers only — a touch "move" would park the glow where the
        // finger lifted and leave it stuck there.
        if (e.pointerType !== "mouse") return;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--glow", "1");
      }}
      onPointerLeave={() => ref.current?.style.setProperty("--glow", "0")}
      className={cn("panel group/spot isolate overflow-hidden", className)}
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[var(--glow,0)] transition-opacity duration-500 motion-reduce:hidden"
        style={{
          background: `radial-gradient(${radius} circle at var(--mx) var(--my), rgba(255,26,110,0.14), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
