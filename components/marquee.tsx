"use client";

import { useLocale } from "@/components/locale-provider";

/** Endless band of the stack — CSS-only, pauses on hover. */
export function Marquee() {
  const { t } = useLocale();
  const items = [...t.hero.frontendSkills, ...t.hero.backendSkills].map((s) => s.label);
  // Two identical halves so translating -50% loops seamlessly.
  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden
      className="marquee relative -rotate-1 overflow-hidden border-y border-white/15 bg-accent py-4 text-black"
    >
      <div className="animate-marquee flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {track.map((label, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-8 pr-8 font-display text-2xl font-semibold uppercase tracking-tight md:text-3xl"
              >
                {label}
                <span className="text-lg">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
