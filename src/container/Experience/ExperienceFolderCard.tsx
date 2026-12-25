"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PaperCrumple } from "@/components/ui/PaperCrumple";
import { SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";
import type { AboutExperience, ExperienceCardTone } from "@/types/portfolio";

export const EXPERIENCE_TONE_STYLES: Record<
  ExperienceCardTone,
  { surface: string; title: string; body: string; meta: string; dot: string; tagBg: string; previewBg: string; border: string }
> = {
  darkPink: {
    surface: "bg-[#9d174d] text-white",
    title: "text-white",
    body: "text-[#fce7f3]",
    meta: "text-[#fbcfe8]",
    dot: "bg-[#f9a8d4]",
    tagBg: "bg-white/15 text-white border-white/25",
    previewBg: "from-[#831843] via-[#be185d] to-[#500724]",
    border: "border-[#f472b6]/45",
  },
  dark: {
    surface: "bg-[#1a1118] text-[#f8f4f6]",
    title: "text-[#ffffff]",
    body: "text-[#e5d8e0]",
    meta: "text-[#f472b6]",
    dot: "bg-[#ec4899]",
    tagBg: "bg-[#2b1a27] text-[#fbcfe8] border-[#f472b6]/30",
    previewBg: "from-[#281724] via-[#431833] to-[#1a1118]",
    border: "border-[#f472b6]/40",
  },
  softPink: {
    surface: "bg-[#fce7f3] text-[#1a1a2e]",
    title: "text-[#1a1a2e]",
    body: "text-[#4a3543]",
    meta: "text-[#be185d]",
    dot: "bg-[#be185d]",
    tagBg: "bg-white/80 text-[#be185d] border-[#ec4899]/30",
    previewBg: "from-[#fbcfe8] via-[#f9a8d4] to-[#fdf2f8]",
    border: "border-[#ec4899]/30",
  },
  white: {
    surface: "bg-white text-[#1a1a2e] dark:bg-[#241621] dark:text-[#f8f4f6]",
    title: "text-[#1a1a2e] dark:text-[#f8f4f6]",
    body: "text-[#4b5563] dark:text-[#d4c6cf]",
    meta: "text-[#be185d] dark:text-[#f472b6]",
    dot: "bg-[#ec4899]",
    tagBg: "bg-[#fdf2f8] text-[#be185d] border-[#ec4899]/25 dark:bg-[#321b2d] dark:text-[#fbcfe8]",
    previewBg: "from-[#fdf2f8] via-[#fce7f3] to-[#f9a8d4]/60 dark:from-[#2d1828] dark:via-[#4a1936] dark:to-[#1a0f18]",
    border: "border-[#ec4899]/30",
  },
  roseDark: {
    surface: "bg-[#be185d] text-white",
    title: "text-white",
    body: "text-[#fdf2f8]/95",
    meta: "text-[#fbcfe8]",
    dot: "bg-white",
    tagBg: "bg-white/15 text-white border-white/25",
    previewBg: "from-[#9d174d] via-[#db2777] to-[#831843]",
    border: "border-white/25",
  },
};

interface ExperienceFolderCardProps {
  experience: AboutExperience;
  isFirstTab: boolean;
  isLastTab: boolean;
}

export const ExperienceFolderCard = ({ experience, isFirstTab, isLastTab }: ExperienceFolderCardProps) => {
  const tone = EXPERIENCE_TONE_STYLES[experience.tone];
  const hasMultipleRoles = experience.roles.length > 1;
  const [photoIndex, setPhotoIndex] = useState(0);

  const totalPhotos = experience.images.length;
  const currentImage = totalPhotos > 0 ? experience.images[photoIndex % totalPhotos] : undefined;

  const stepPhoto = (delta: number) => {
    if (totalPhotos <= 1) return;
    setPhotoIndex((prev) => (prev + delta + totalPhotos) % totalPhotos);
  };

  return (
    <motion.article
      key={experience.id}
      role="tabpanel"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: SMOOTH_EASE }}
      className={cn(
        "relative z-20 -mt-px w-full rounded-2xl border px-6 py-7 text-left shadow-[0_18px_40px_rgba(20,13,18,0.14)] sm:rounded-3xl sm:px-9 sm:py-9",
        isFirstTab && "rounded-tl-none sm:rounded-tl-none",
        isLastTab && "rounded-tr-none sm:rounded-tr-none",
        tone.surface,
        tone.border,
      )}
    >
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start gap-4 lg:col-span-7">
          <div className={cn("inline-flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]", tone.meta)}>
            <span className={cn("h-1.5 w-1.5 rounded-[1px]", tone.dot)} aria-hidden="true" />
            <span>{experience.duration}</span>
            <span aria-hidden="true">·</span>
            <span>{experience.location}</span>
          </div>

          <h3 className={cn("text-xl font-extrabold leading-snug tracking-tight sm:text-2xl", tone.title)}>
            {experience.organization}
          </h3>

          {experience.summary && (
            <p className={cn("text-sm leading-relaxed sm:text-[15px]", tone.body)}>
              {experience.summary}
            </p>
          )}

          <div className={cn("w-full space-y-4", hasMultipleRoles && "relative pl-4 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-current/25")}>
            {experience.roles.map((role) => (
              <div key={role.title} className="relative space-y-1.5">
                {hasMultipleRoles && (
                  <span
                    aria-hidden="true"
                    className={cn("absolute top-1.5 -left-4 h-2.5 w-2.5 rounded-full ring-2 ring-current/20", tone.dot)}
                  />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h4 className={cn("text-sm font-bold sm:text-[15px]", tone.title)}>{role.title}</h4>
                  <span className={cn("font-mono text-[10px] font-semibold uppercase tracking-wider", tone.meta)}>
                    {role.period}
                  </span>
                </div>
                <ul className={cn("space-y-1 text-xs leading-relaxed sm:text-[13px]", tone.body)}>
                  {role.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full opacity-80", tone.dot)} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {experience.tags && experience.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {experience.tags.map((tag) => (
                <span key={tag} className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold", tone.tagBg)}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          {experience.links && experience.links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {experience.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition-opacity hover:opacity-80",
                    tone.tagBg,
                  )}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="relative flex flex-col items-center gap-3 lg:col-span-5 lg:pt-2">
          <div className="relative aspect-[16/10] w-full overflow-visible">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-1.5 z-20 h-4 w-12 -rotate-12 rounded-[2px] bg-white/45 shadow-xs backdrop-blur-[2px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-1.5 z-20 h-4 w-12 rotate-12 rounded-[2px] bg-white/45 shadow-xs backdrop-blur-[2px]"
            />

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
                  alt={experience.organization}
                  src={currentImage}
                  creaseStrength={0.18}
                  crumpleAmount={0.85}
                  crumpleDuration={0.55}
                  detail={64}
                  disabled={false}
                  dragRadius={180}
                  dragRotation={10}
                  draggable
                  foldCount={6}
                  foldSharpness={0.6}
                  height={400}
                  imageFit="contain"
                  lightAngle={-35}
                  lightIntensity={1.8}
                  paperColor="#f4f0e8"
                  paperTexture={0.24}
                  releaseBehavior="restore"
                  releaseDuration={0.4}
                  returnToOrigin
                  rotation={-2}
                  roughness={0.92}
                  sceneHeight={360}
                  seed={7}
                  shadow
                  shadowOpacity={0.16}
                  width={400}
                  wrinkleDepth={0.65}
                  fallback={
                    <div className={cn("flex h-full w-full flex-col justify-between bg-gradient-to-br p-5", tone.previewBg)}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold tracking-[0.2em] opacity-85">
                          #{experience.index}
                        </span>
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
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      idx === photoIndex ? "w-5 bg-current" : "w-1.5 bg-current/35",
                    )}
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
        </div>
      </div>
    </motion.article>
  );
};
