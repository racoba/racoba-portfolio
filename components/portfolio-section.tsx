"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { EASE_OUT, SectionHeading } from "@/components/motion/primitives";
import type { PortfolioCategory } from "@/lib/i18n/types";

const FILTER_ORDER: PortfolioCategory[] = ["all", "websites", "apps"];

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const cls =
    "object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]";

  if (src.endsWith(".svg")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- SVG served as-is
      <img src={src} alt={alt} className={`absolute inset-0 h-full w-full ${cls}`} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={cls}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  );
}

export function PortfolioSection({ id }: { id?: string }) {
  const { t } = useLocale();
  const [selected, setFilter] = useState<PortfolioCategory>("all");

  const filtersInUse = useMemo(() => {
    const withWorks = new Set(t.portfolio.works.map((w) => w.category));
    return FILTER_ORDER.filter((key) => key === "all" || withWorks.has(key));
  }, [t.portfolio.works]);

  // Fall back to "all" if the chosen category has no works (e.g. after a locale switch).
  const filter: PortfolioCategory = filtersInUse.includes(selected) ? selected : "all";

  const counts = useMemo(() => {
    const c: Record<PortfolioCategory, number> = { all: t.portfolio.works.length, websites: 0, apps: 0 };
    t.portfolio.works.forEach((w) => (c[w.category] += 1));
    return c;
  }, [t.portfolio.works]);

  const visible = useMemo(
    () => (filter === "all" ? t.portfolio.works : t.portfolio.works.filter((p) => p.category === filter)),
    [filter, t.portfolio.works],
  );

  return (
    <section id={id} className="relative px-6 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="02" title={t.portfolio.sectionTitle} />

          <nav
            className="mb-14 flex w-fit items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1 md:mb-20"
            aria-label={t.portfolio.filterLabel}
          >
            {filtersInUse.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    active ? "text-black" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {t.portfolio.filters[key]}
                    <span className={`font-mono text-[10px] ${active ? "text-black/60" : "text-zinc-400"}`}>
                      {counts[key]}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <LayoutGroup>
          <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: (i % 3) * 0.08 }}
                  className={i === 0 && filter === "all" ? "sm:col-span-2" : ""}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block h-full overflow-hidden rounded-3xl border border-white/[0.14] bg-surface transition-colors duration-500 hover:border-white/20"
                  >
                    <div
                      className={`relative overflow-hidden ${
                        i === 0 && filter === "all" ? "aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                    >
                      <ProjectImage src={project.image} alt={project.description} />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-accent text-black opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <ArrowUpRight className="h-5 w-5" />
                        <span className="sr-only">{t.ui.visitProject}</span>
                      </span>

                      <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-300">
                        {t.portfolio.filters[project.category]}
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
                          {project.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 max-h-0 overflow-hidden text-sm leading-relaxed text-zinc-300 opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100 group-focus-visible:max-h-16 group-focus-visible:opacity-100 max-md:max-h-16 max-md:opacity-100">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
