"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ABOUT_EXPERIENCE_CATEGORIES } from "@/constants/about";
import {
  EXPERIENCE_TAB_SPRING,
  EXPERIENCE_TONE_STYLES,
  PUSRI_EXPERIENCE_ID,
  PUSRI_UNLOCK_DATE,
} from "@/constants/experience";
import { SMOOTH_EASE } from "@/constants/motion";
import { ExperienceFolderCard } from "@/container/Experience/ExperienceFolderCard";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { getExperienceTabClipPath } from "@/lib/experience";
import { cn } from "@/lib/utils";
import type { ExperienceCategory } from "@/types/portfolio";

export const ExperienceArchive = () => {
  const prefersReducedMotion = useReducedMotion();
  const { mounted } = useHydratedTheme();
  const [category, setCategory] = useState<ExperienceCategory>("work");
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const isPusriUnlocked = mounted && new Date() >= PUSRI_UNLOCK_DATE;

  const currentGroup =
    ABOUT_EXPERIENCE_CATEGORIES.find((group) => group.id === category) ?? ABOUT_EXPERIENCE_CATEGORIES[0];
  const items = currentGroup.items;
  const activeExperience = activeIndex !== null ? items[activeIndex] ?? null : null;
  const isMultiTab = items.length > 1;

  const handleCategoryChange = (nextCategory: ExperienceCategory) => {
    setCategory(nextCategory);
    setActiveIndex(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: SMOOTH_EASE }}
      className="flex w-full flex-col"
    >
      <div className="mb-3 inline-flex items-center gap-1 self-center rounded-full border border-border bg-card p-1 shadow-xs lg:hidden">
        {ABOUT_EXPERIENCE_CATEGORIES.map((group) => {
          const isSelected = group.id === category;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => handleCategoryChange(group.id)}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isSelected ? "text-white" : "text-text-muted hover:text-text",
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="exp-category-mobile-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-primary-dark shadow-xs"
                />
              )}
              <span className="relative z-10">
                {group.label} ({group.items.length})
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tablist"
        aria-label={`${currentGroup.label} tabs`}
        className={cn(
          "flex w-full items-end gap-1 overflow-x-auto pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          isMultiTab ? "md:gap-1" : "justify-start",
        )}
      >
        {items.map((experience, idx) => {
          const isActive = activeIndex === idx;
          const isLockedTab = experience.id === PUSRI_EXPERIENCE_ID && !isPusriUnlocked;
          const tone = EXPERIENCE_TONE_STYLES[experience.tone];

          return (
            <motion.button
              key={experience.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(isActive ? null : idx)}
              animate={prefersReducedMotion ? undefined : { y: isActive ? -4 : 4 }}
              whileHover={prefersReducedMotion ? undefined : { y: isActive ? -4 : -2 }}
              transition={EXPERIENCE_TAB_SPRING}
              style={{ clipPath: getExperienceTabClipPath(idx, items.length) }}
              className={cn(
                "relative flex cursor-pointer items-center justify-center pt-2.5 pb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-opacity focus-visible:outline-none sm:text-[11px]",
                isMultiTab ? "shrink-0 px-4 md:min-w-0 md:flex-1 md:px-2.5" : "shrink-0 px-6",
                tone.surface,
                isActive ? "z-30 opacity-100" : "z-10 opacity-75 hover:opacity-95",
              )}
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap">
                <span className={cn("h-1.5 w-1.5 shrink-0 rounded-[1px]", tone.dot)} aria-hidden="true" />
                <span>{isLockedTab ? `${experience.index} · Coming Soon` : experience.tabLabel}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="relative min-h-[380px] w-full [perspective:1200px] sm:min-h-[420px]">
        <div className="hidden lg:absolute lg:top-0 lg:bottom-0 lg:-left-14 lg:flex lg:w-11 lg:flex-col lg:items-stretch lg:gap-1.5 lg:rounded-2xl lg:border lg:border-border lg:bg-card lg:p-1.5 lg:shadow-xs">
          {ABOUT_EXPERIENCE_CATEGORIES.map((group) => {
            const isSelected = group.id === category;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleCategoryChange(group.id)}
                className={cn(
                  "relative flex flex-1 cursor-pointer items-center justify-center rounded-xl py-3 text-[11px] font-bold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isSelected ? "text-white" : "text-text-muted hover:text-text",
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="exp-category-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-primary-dark shadow-xs"
                  />
                )}
                <span className="relative z-10 rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">
                  {group.label} ({group.items.length})
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeExperience ? (
            <ExperienceFolderCard
              key={activeExperience.id}
              experience={activeExperience}
              isFirstTab={activeIndex === 0}
              isLastTab={isMultiTab && activeIndex === items.length - 1}
              isLocked={activeExperience.id === PUSRI_EXPERIENCE_ID && !isPusriUnlocked}
            />
          ) : (
            <motion.div
              key="closed-folder-bar"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: SMOOTH_EASE }}
              className="w-full rounded-b-2xl border border-border bg-card/90 px-6 py-5 text-center text-xs font-medium text-text-muted"
            >
              Select a tab above to view {currentGroup.label.toLowerCase()} details.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
