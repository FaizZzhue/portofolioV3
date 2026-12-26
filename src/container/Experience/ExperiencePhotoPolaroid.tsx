"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaperCrumple } from "@/components/ui/PaperCrumple";
import { EXPERIENCE_PAPER_PROPS } from "@/constants/experience";
import { SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";
import type { AboutExperience, ExperienceToneStyle } from "@/types/portfolio";

interface ExperiencePhotoPolaroidProps {
  experience: AboutExperience;
  tone: ExperienceToneStyle;
}

export const ExperiencePhotoPolaroid = ({ experience, tone }: ExperiencePhotoPolaroidProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [photoIndex, setPhotoIndex] = useState(0);

  const totalPhotos = experience.images.length;
  const currentImage = totalPhotos > 0 ? experience.images[photoIndex % totalPhotos] : undefined;

  const stepPhoto = (delta: number) => {
    if (totalPhotos <= 1) return;
    setPhotoIndex((prev) => (prev + delta + totalPhotos) % totalPhotos);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      whileHover={prefersReducedMotion ? undefined : { rotate: 0, y: -4, scale: 1.02 }}
      transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : 0.08, ease: SMOOTH_EASE }}
      className="relative flex flex-col items-center gap-3 lg:col-span-5 lg:pt-2"
    >
      <div className="relative aspect-[16/10] w-full overflow-visible">
        <span aria-hidden="true" className="pointer-events-none absolute -top-2 -left-1.5 z-20 h-4 w-12 -rotate-12 rounded-[2px] bg-white/45 shadow-xs backdrop-blur-[2px]" />
        <span aria-hidden="true" className="pointer-events-none absolute -top-2 -right-1.5 z-20 h-4 w-12 rotate-12 rounded-[2px] bg-white/45 shadow-xs backdrop-blur-[2px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={`${experience.id}-${photoIndex}`}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.24, ease: SMOOTH_EASE }}
            className="h-full w-full"
          >
            <PaperCrumple
              {...EXPERIENCE_PAPER_PROPS}
              alt={experience.organization}
              src={currentImage}
              fallback={
                <div className={cn("flex h-full w-full flex-col justify-between bg-gradient-to-br p-5", tone.previewBg)}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] opacity-85">#{experience.index}</span>
                    <span className="rounded-full border border-current/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-85">
                      {experience.roles.length > 1 ? `${experience.roles.length} Roles` : "Drag me"}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-extrabold leading-snug tracking-tight sm:text-lg">
                      {experience.organization}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                      {experience.roles[0]?.title}
                    </p>
                  </div>
                </div>
              }
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {totalPhotos > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => stepPhoto(-1)}
            aria-label="Previous photo"
            className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full border transition-opacity hover:opacity-80", tone.tagBg)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            {experience.images.map((imgPath, idx) => (
              <button
                key={imgPath}
                type="button"
                aria-label={`Photo ${idx + 1}`}
                onClick={() => setPhotoIndex(idx)}
                className={cn("h-1.5 rounded-full transition-all", idx === photoIndex ? "w-5 bg-current" : "w-1.5 bg-current/35")}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => stepPhoto(1)}
            aria-label="Next photo"
            className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full border transition-opacity hover:opacity-80", tone.tagBg)}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </motion.div>
  );
};
