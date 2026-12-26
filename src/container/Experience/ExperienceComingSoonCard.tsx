"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { useCountdown } from "@/hooks/useCountdown";
import { cn } from "@/lib/utils";
import type { ExperienceToneStyle } from "@/types/portfolio";

interface ExperienceComingSoonCardProps {
  tone: ExperienceToneStyle;
  unlockDate: Date;
}

export const ExperienceComingSoonCard = ({ tone, unlockDate }: ExperienceComingSoonCardProps) => {
  const prefersReducedMotion = useReducedMotion();
  const countdown = useCountdown(unlockDate);

  const units = [
    { label: "Days", value: countdown ? String(countdown.days).padStart(2, "0") : "--" },
    { label: "Hours", value: countdown ? String(countdown.hours).padStart(2, "0") : "--" },
    { label: "Mins", value: countdown ? String(countdown.minutes).padStart(2, "0") : "--" },
  ];

  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center gap-6 py-8 text-center sm:min-h-[330px]">
      <motion.h3
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: SMOOTH_EASE }}
        className={cn("text-3xl font-extrabold tracking-tight sm:text-4xl", tone.title)}
      >
        Coming Soon
      </motion.h3>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: 0.08, ease: SMOOTH_EASE }}
        className="grid grid-cols-3 gap-3 sm:gap-4"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex min-w-[74px] flex-col items-center rounded-xl border border-white/15 bg-black/20 px-4 py-3 backdrop-blur-xs sm:min-w-[88px]"
          >
            <span className={cn("font-mono text-2xl font-extrabold tracking-tight sm:text-3xl", tone.title)}>
              {unit.value}
            </span>
            <span className={cn("mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em]", tone.meta)}>
              {unit.label}
            </span>
          </div>
        ))}
      </motion.div>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.38, delay: 0.14, ease: SMOOTH_EASE }}
        className={cn("font-mono text-xs tracking-wide", tone.meta)}
      >
        Unlocks automatically on January 4, 2027.
      </motion.p>
    </div>
  );
};
