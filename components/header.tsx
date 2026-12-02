"use client";

import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { EASE_OUT } from "@/components/motion/primitives";

const SECTION_IDS = ["home", "about", "portfolio", "resume", "services", "contact"] as const;
type SectionId = (typeof SECTION_IDS)[number];

function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return active;
}

function LocaleSwitch({ large = false, tabIndex }: { large?: boolean; tabIndex?: number }) {
  const { locale, setLocale } = useLocale();
  return (
    <div
      className={`relative flex items-center rounded-full border border-white/15 p-1 font-mono ${
        large ? "text-sm" : "text-[11px]"
      }`}
    >
      {(["pt", "en"] as const).map((code) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            tabIndex={tabIndex}
            onClick={() => setLocale(code)}
            aria-pressed={isActive}
            className={`relative rounded-full uppercase transition-colors ${
              large ? "px-4 py-2" : "px-2.5 py-1"
            } ${isActive ? "text-black" : "text-zinc-300 hover:text-white"}`}
          >
            {isActive && (
              <motion.span
                layoutId={large ? "locale-pill-mobile" : "locale-pill"}
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative">{code}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const { locale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  const labels: Record<SectionId, string> = {
    home: t.nav.home,
    about: t.nav.about,
    portfolio: t.nav.portfolio,
    resume: t.nav.resume,
    services: t.nav.services,
    contact: t.nav.contact,
  };

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const navAria = locale === "pt" ? "Navegação principal" : "Main navigation";
  const openMenuLabel = locale === "pt" ? "Abrir menu" : "Open menu";
  const closeMenuLabel = locale === "pt" ? "Fechar menu" : "Close menu";
  const langLabel = locale === "pt" ? "Idioma" : "Language";

  return (
    <>
      {/* Reading progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6"
      >
        <div
          className={`ios-no-backdrop mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-[background-color,border-color,box-shadow] duration-500 md:px-5 ${
            scrolled
              ? "border-white/15 bg-[#0c0c0f]/75 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-display text-base font-semibold tracking-tight"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent font-mono text-xs font-bold text-black transition-transform duration-500 group-hover:rotate-[360deg]">
              BR
            </span>
            <span className="hidden sm:inline">{t.brand}</span>
          </a>

          <nav className="hidden items-center md:flex" aria-label={navAria}>
            {SECTION_IDS.map((id) => {
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors lg:px-4 ${
                    isActive ? "text-white" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{labels[id]}</span>
                </a>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <LocaleSwitch />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-full p-2 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            aria-label={openMenuLabel}
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={navAria}
            className="fixed inset-0 z-[100] flex flex-col bg-[#08080a] px-6 pb-8 pt-5 md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-400">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-2 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label={closeMenuLabel}
              >
                <X className="h-6 w-6" strokeWidth={1.5} aria-hidden />
              </button>
            </div>

            <nav className="mt-10 flex flex-1 flex-col gap-1">
              {SECTION_IDS.map((id, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.15 + i * 0.05 }}
                  className={`flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight ${
                    active === id ? "text-accent" : "text-white"
                  }`}
                >
                  <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
                  {labels[id]}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="border-t border-white/15 pt-6"
            >
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                {langLabel}
              </p>
              <LocaleSwitch large />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
