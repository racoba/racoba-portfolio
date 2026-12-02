"use client";

import type { ReactElement } from "react";
import { ArrowUp, ArrowUpRight, Mail, Phone, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "@/components/locale-provider";
import { EASE_OUT, Magnetic, Reveal } from "@/components/motion/primitives";

function IconGitHub({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

function IconLinkedIn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.75-.85a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0Z" />
    </svg>
  );
}

type SocialItem = {
  label: string;
  href: string;
  Icon: ((p: { className?: string }) => ReactElement) | LucideIcon;
  external?: boolean;
};

export function ContactSection({ id }: { id?: string }) {
  const { t } = useLocale();

  const socials: SocialItem[] = [
    { label: t.contact.github, href: t.links.github, Icon: IconGitHub, external: true },
    { label: t.contact.linkedIn, href: t.links.linkedIn, Icon: IconLinkedIn, external: true },
    { label: t.contact.instagram, href: t.links.instagram, Icon: IconInstagram, external: true },
  ];

  const titleWords = t.contact.sectionTitle.split(" ");

  return (
    <section id={id} className="relative overflow-hidden px-6 pb-10 pt-28 md:px-8 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-zinc-400">
          <span className="text-accent">05</span> — {t.nav.contact}
        </p>

        <motion.h2
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="font-display text-[clamp(3rem,11vw,9rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
        >
          {titleWords.map((w, i) => (
            <span key={`${w}-${i}`} className="mr-[0.25em] inline-block overflow-hidden pb-[0.06em] align-top">
              <motion.span
                className={`inline-block ${i === titleWords.length - 1 ? "text-accent" : ""}`}
                variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.1 }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-6">
            <a
              href={t.links.mailto}
              className="group flex items-center gap-4 font-display text-lg font-medium tracking-tight text-white min-[420px]:text-xl sm:text-2xl lg:text-[2rem]"
            >
              <Mail className="h-6 w-6 shrink-0 text-accent md:h-8 md:w-8" strokeWidth={1.4} />
              <span className="relative min-w-0 [overflow-wrap:anywhere]">
                {t.contact.emailAddress}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              </span>
              <ArrowUpRight className="hidden h-6 w-6 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent sm:block" />
            </a>
            <a
              href={t.links.tel}
              className="group flex items-center gap-4 text-lg text-zinc-300 transition-colors hover:text-white"
            >
              <Phone className="h-5 w-5 text-accent" strokeWidth={1.4} />
              <span className="sr-only">{t.contact.phone}: </span>
              {t.contact.phoneNumber}
            </a>
          </Reveal>

          <Reveal delay={0.1} className="flex items-start gap-3 md:justify-end">
            {socials.map(({ label, href, Icon, external }) => (
              <Magnetic key={label} strength={0.4}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid h-16 w-16 place-items-center rounded-full border border-white/15 text-white transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-black"
                >
                  <Icon className="h-6 w-6" />
                </a>
              </Magnetic>
            ))}
          </Reveal>
        </div>

        <footer className="mt-28 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 font-mono text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} — {t.ui.footer}
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] transition-colors hover:text-white"
          >
            {t.ui.backToTop}
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </footer>
      </div>
    </section>
  );
}
