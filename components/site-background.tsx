"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";

const GLOW_QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeGlow(cb: () => void) {
  const mq = window.matchMedia(GLOW_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Cursor-following glow — only on devices with a real mouse. */
function CursorGlow() {
  const enabled = useSyncExternalStore(
    subscribeGlow,
    () => window.matchMedia(GLOW_QUERY).matches,
    () => false,
  );
  const x = useSpring(useMotionValue(-500), { stiffness: 120, damping: 25 });
  const y = useSpring(useMotionValue(-500), { stiffness: 120, damping: 25 });
  const background = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgb(var(--accent-rgb) / 0.07), transparent 70%)`;

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return <motion.div className="absolute inset-0" style={{ background }} />;
}

export function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-grid absolute inset-0" />
      <div className="site-bg-blob animate-drift-a absolute -right-40 -top-24 h-[560px] w-[560px] rounded-full bg-violet-700/15 blur-[130px]" />
      <div className="site-bg-blob animate-drift-b absolute -left-48 top-[45vh] h-[520px] w-[520px] rounded-full bg-accent/[0.07] blur-[120px]" />
      <div className="site-bg-blob animate-drift-a absolute bottom-[-20vh] right-[10%] hidden h-[480px] w-[480px] rounded-full bg-sky-600/12 blur-[120px] md:block" />
      <CursorGlow />
      <div className="bg-noise ios-no-blend absolute inset-0" />
    </div>
  );
}
