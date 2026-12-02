"use client";

import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { useLocale } from "@/components/locale-provider";
import { EASE_OUT, SectionHeading } from "@/components/motion/primitives";

export function ResumeSection({ id }: { id?: string }) {
  const { t } = useLocale();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.6"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id={id} className="relative px-6 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="03" title={t.resume.sectionTitle} align="center" />

        <ol ref={listRef} className="relative">
          {/* Track + progress line that fills as you scroll */}
          <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0 md:left-1/2"
          />

          {t.resume.entries.map((item, index) => {
            const right = index % 2 === 1;
            const Icon = item.icon === "grad" ? GraduationCap : BriefcaseBusiness;
            return (
              <li key={`resume-${index}`} className="relative pb-14 pl-14 last:pb-0 md:grid md:grid-cols-2 md:pl-0">
                {/* Node */}
                <motion.span
                  initial={{ scale: 0.4, backgroundColor: "#3f3f46" }}
                  whileInView={{ scale: 1, backgroundColor: "#b9a2ff" /* = --accent */ }}
                  viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="absolute left-[19px] top-1 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border-4 border-background text-black md:left-1/2"
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: right ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.8, ease: EASE_OUT }}
                  className={
                    right
                      ? "md:col-start-2 md:pl-14"
                      : "md:col-start-1 md:pr-14 md:text-right"
                  }
                >
                  <span className="font-mono text-sm text-accent">{item.year}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 md:text-[15px]">
                    {item.body.map((segment, i) => (
                      <span
                        key={`seg-${index}-${i}`}
                        className={segment.underline ? "underline decoration-white/40 underline-offset-4" : undefined}
                      >
                        {segment.text}
                      </span>
                    ))}
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
