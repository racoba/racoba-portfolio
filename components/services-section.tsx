"use client";

import { Bot, BrainCircuit, Gauge, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "@/components/locale-provider";
import { EASE_OUT, SectionHeading } from "@/components/motion/primitives";

const servicesMeta: { key: "speed" | "fullStack" | "aiAgents"; Icon: LucideIcon }[] = [
  { key: "speed", Icon: Gauge },
  { key: "fullStack", Icon: BrainCircuit },
  { key: "aiAgents", Icon: Bot },
];

/** Card with a soft spotlight that follows the cursor (CSS vars, no re-render). */
function SpotlightCard({
  index,
  title,
  description,
  Icon,
}: {
  index: number;
  title: string;
  description: string;
  Icon: LucideIcon;
}) {
  function onMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      onPointerMove={onMove}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.14] bg-surface p-8 md:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--accent-rgb) / 0.12), transparent 60%)",
        }}
      />

      <div className="relative flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.04] text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
          <Icon className="h-7 w-7" strokeWidth={1.4} />
        </span>
        <span className="font-mono text-xs text-zinc-400">0{index + 1}</span>
      </div>

      <h3 className="relative mt-12 font-display text-2xl font-semibold tracking-tight text-white">
        {title}
      </h3>
      <p className="relative mt-4 text-sm leading-relaxed text-zinc-300 md:text-[15px]">
        {description}
      </p>
    </motion.article>
  );
}

export function ServicesSection({ id }: { id?: string }) {
  const { t } = useLocale();

  const copy = {
    speed: { title: t.services.speedTitle, description: t.services.speedDesc },
    fullStack: { title: t.services.fullStackTitle, description: t.services.fullStackDesc },
    aiAgents: { title: t.services.aiAgentsTitle, description: t.services.aiAgentsDesc },
  };

  return (
    <section id={id} className="relative px-6 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" title={t.services.sectionTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {servicesMeta.map(({ key, Icon }, i) => (
            <SpotlightCard key={key} index={i} Icon={Icon} {...copy[key]} />
          ))}
        </div>
      </div>
    </section>
  );
}
