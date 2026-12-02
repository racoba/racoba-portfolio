"use client";

import { Code2, Database } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useLocale } from "@/components/locale-provider";
import { Reveal, SectionHeading } from "@/components/motion/primitives";
import { SkillBar } from "@/components/skill-bar";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.3, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

/** Lead paragraph that lights up word by word as it scrolls through the viewport. */
function ScrollLitParagraph({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="font-display text-2xl font-medium leading-snug tracking-tight text-white md:text-[2.1rem] md:leading-[1.25]"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word
            key={`${w}-${i}`}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

export function AboutSection({ id }: { id?: string }) {
  const { t } = useLocale();
  const [lead, ...paragraphs] = t.about.paragraphs;

  return (
    <section id={id} className="relative px-6 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" title={t.about.sectionTitle} />

        <ScrollLitParagraph text={lead} />

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-base leading-relaxed text-zinc-300 md:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <dl className="divide-y divide-white/[0.14] border-y border-white/[0.14]">
              {t.hero.info.map((row) => (
                <div
                  key={row.label}
                  className="group flex items-baseline justify-between gap-6 py-4 transition-colors"
                >
                  <dt className="shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-zinc-400 transition-colors group-hover:text-accent">
                    {row.label}
                  </dt>
                  <dd className="text-right text-sm text-zinc-200 md:text-base">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-24">
          <Reveal className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-zinc-400">
            {t.about.skillsTitle}
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: t.hero.frontendTitle, skills: t.hero.frontendSkills, Icon: Code2 },
              { title: t.hero.backendTitle, skills: t.hero.backendSkills, Icon: Database },
            ].map(({ title, skills, Icon }, col) => (
              <Reveal key={title} delay={col * 0.12}>
                <article className="ios-no-backdrop h-full rounded-3xl border border-white/[0.14] bg-white/[0.03] p-8 backdrop-blur-md transition-colors hover:border-white/15">
                  <div className="mb-8 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{title}</h3>
                  </div>
                  <div className="space-y-6">
                    {skills.map((s, i) => (
                      <SkillBar key={s.label} label={s.label} pct={s.pct} delay={0.15 + i * 0.12} />
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
