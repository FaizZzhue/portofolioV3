"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE_TONE_STYLES, PUSRI_UNLOCK_DATE } from "@/constants/experience";
import { SMOOTH_EASE } from "@/constants/motion";
import { ExperienceComingSoonCard } from "@/container/Experience/ExperienceComingSoonCard";
import { ExperiencePhotoPolaroid } from "@/container/Experience/ExperiencePhotoPolaroid";
import { ExperienceRoleTimeline } from "@/container/Experience/ExperienceRoleTimeline";
import { cn } from "@/lib/utils";
import type { AboutExperience } from "@/types/portfolio";

interface ExperienceFolderCardProps {
  experience: AboutExperience;
  isFirstTab: boolean;
  isLastTab: boolean;
  isLocked?: boolean;
}

export const ExperienceFolderCard = ({ experience, isFirstTab, isLastTab, isLocked = false }: ExperienceFolderCardProps) => {
  const prefersReducedMotion = useReducedMotion();
  const tone = EXPERIENCE_TONE_STYLES[experience.tone];

  return (
    <motion.article
      key={experience.id}
      role="tabpanel"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: -16, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: 10, y: -16, scale: 0.97 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.44, ease: SMOOTH_EASE }}
      style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
      className={cn(
        "relative z-20 -mt-1 min-h-[380px] w-full rounded-2xl border px-5 py-6 text-left shadow-[0_18px_40px_rgba(20,13,18,0.14)] sm:min-h-[420px] sm:rounded-3xl sm:px-9 sm:py-9",
        isFirstTab && "rounded-tl-none sm:rounded-tl-none",
        isLastTab && "rounded-tr-none sm:rounded-tr-none",
        tone.surface,
        tone.border,
      )}
    >
      {isLocked ? (
        <ExperienceComingSoonCard tone={tone} unlockDate={PUSRI_UNLOCK_DATE} />
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <ExperienceRoleTimeline experience={experience} tone={tone} />
          <ExperiencePhotoPolaroid experience={experience} tone={tone} />
        </div>
      )}
    </motion.article>
  );
};
