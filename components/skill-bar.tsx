"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { EASE_OUT } from "@/components/motion/primitives";

export function SkillBar({ label, pct, delay = 0 }: { label: string; pct: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => `${Math.round(v)}%`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, pct, { duration: 1.4, ease: EASE_OUT, delay });
    return () => controls.stop();
  }, [inView, pct, delay, value]);

  return (
    <div ref={ref} className="space-y-2.5">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-zinc-200">{label}</span>
        <motion.span className="font-mono text-xs tabular-nums text-zinc-400">{rounded}</motion.span>
      </div>
      <div className="h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-accent/60 to-accent"
          style={{ width: `${pct}%` }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE_OUT, delay }}
        />
      </div>
    </div>
  );
}
