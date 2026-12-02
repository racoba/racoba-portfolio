"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { useLocale } from "@/components/locale-provider";
import { EASE_OUT, Magnetic } from "@/components/motion/primitives";

/** Each letter rises out of a mask, staggered. Never wraps mid-word. */
function SplitWord({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden whitespace-nowrap pb-[0.08em] ${className ?? ""}`} aria-hidden>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="inline-block"
          initial={{ y: "115%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1, ease: EASE_OUT, delay: delay + i * 0.035 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function Portrait() {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  const badgeX = useSpring(useTransform(px, [-0.5, 0.5], [-18, 18]), { stiffness: 120, damping: 20 });
  const badgeY = useSpring(useTransform(py, [-0.5, 0.5], [-18, 18]), { stiffness: 120, damping: 20 });
  const badge2X = useTransform(badgeX, (v) => -v);
  const badge2Y = useTransform(badgeY, (v) => -v);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, filter: "blur(12px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.5 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-[260px] [perspective:1000px] sm:w-[300px] lg:w-[340px]"
    >
      {/* Rotating ring */}
      <motion.div
        aria-hidden
        className="absolute -inset-6 rounded-full border border-dashed border-white/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] overflow-hidden rounded-[48%_52%_44%_56%/54%_46%_54%_46%] border border-white/15 bg-surface shadow-[0_40px_120px_-40px_rgba(139,92,246,0.55)]"
      >
        <Image
          src={t.hero.portraitSrc}
          alt={t.hero.portraitAlt}
          fill
          priority
          sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px"
          className="-scale-x-100 object-cover saturate-[0.85]"
        />
        <div className="ios-no-blend pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-700/40 via-transparent to-accent/15 mix-blend-soft-light" />
      </motion.div>

      <motion.div style={{ x: badgeX, y: badgeY }} className="absolute -right-4 top-10 sm:-right-8">
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
          className="block rounded-full bg-accent px-4 py-2 font-mono text-xs font-bold text-black shadow-[0_10px_40px_-8px_rgb(var(--accent-rgb)/0.6)]"
        >
          {t.hero.badgePrimary}
        </motion.span>
      </motion.div>

      <motion.div style={{ x: badge2X, y: badge2Y }} className="absolute -left-6 bottom-16 sm:-left-10">
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay: 1.2 }}
          className="ios-no-backdrop block rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs font-bold text-white backdrop-blur-md"
        >
          {t.hero.badgeSecondary}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

export function Hero({ id = "home" }: { id?: string }) {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [first, ...rest] = t.hero.name.split(" ");
  const last = rest.join(" ");

  return (
    <section
      ref={ref}
      id={id}
      className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-16 pt-32 md:px-8"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.35fr_1fr]"
      >
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300"
          >
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" />
            {t.hero.role}
          </motion.p>

          {/* Sized so "Racobaldo" (the longest word) fits its column at every breakpoint */}
          <h1 className="font-display text-[clamp(2.75rem,13vw,5rem)] font-semibold leading-[0.9] tracking-[-0.04em] md:text-[clamp(5rem,11vw,7rem)] lg:text-[clamp(5rem,7.4vw,6.75rem)]">
            <span className="sr-only">{t.hero.name}</span>
            <SplitWord text={first} delay={0.3} />
            {last && <SplitWord text={last} delay={0.5} className="text-outline" />}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.1 }}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_40px_-6px_rgb(var(--accent-rgb)/0.7)]"
              >
                {t.hero.contactMe}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#portfolio"
                className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
              >
                {t.hero.viewWork}
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <Portrait />
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400 transition-colors hover:text-white md:flex"
      >
        {t.ui.scrollHint}
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
