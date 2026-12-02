"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { useRef, type ReactNode } from "react";

/** Shared easing: quick start, long soft landing. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/** Fades and lifts its children in once they scroll into view. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Pulls its child slightly toward the cursor (fine pointers only). */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y }}
      className={className ?? "inline-block"}
    >
      {children}
    </motion.div>
  );
}

/** Numbered section heading: "01 — Title" with a line that draws in. */
export function SectionHeading({
  index,
  title,
  align = "left",
}: {
  index: string;
  title: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={`mb-14 md:mb-20 ${centered ? "text-center" : ""}`}>
      <Reveal
        className={`mb-5 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-zinc-400 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="text-accent">{index}</span>
        <motion.span
          aria-hidden
          className="block h-px w-16 origin-left bg-zinc-700"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
        />
      </Reveal>
      {/* The heading (not the masked span) is observed: the span starts clipped, so it would never "enter" view. */}
      <motion.h2
        className="overflow-hidden pb-[0.08em] font-display text-4xl font-semibold tracking-tight md:text-6xl"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      >
        <motion.span
          className="block"
          variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          {title}
        </motion.span>
      </motion.h2>
    </div>
  );
}
