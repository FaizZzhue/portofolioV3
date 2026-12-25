"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ABOUT_EXPERIENCE_CATEGORIES } from "@/constants/about";
import { SMOOTH_EASE } from "@/constants/motion";
import { EXPERIENCE_TONE_STYLES, ExperienceFolderCard } from "@/container/Experience/ExperienceFolderCard";
import { cn } from "@/lib/utils";
import type { ExperienceCategory } from "@/types/portfolio";

const getTabClipPath = (idx: number, total: number) => {
  if (idx === 0) return "polygon(0 0, calc(100% - 12px) 0, 100% 100%, 0 100%)";
  if (idx === total - 1 && total > 1) return "polygon(12px 0, 100% 0, 100% 100%, 0 100%)";
  return "polygon(10px 0, calc(100% - 10px) 0, 100% 100%, 0 100%)";
};

export const ExperienceArchive = () => {
  const [category, setCategory] = useState<ExperienceCategory>("work");
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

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
    <div className="flex w-full flex-col">
      {/* Mobile/tablet horizontal toggle above tabs */}
      <div className="mb-3 inline-flex self-center items-center gap-1 rounded-full border border-border bg-card p-1 shadow-xs lg:hidden">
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
                  layoutId="experience-category-mobile-pill"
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

      {/* Full-width folder tab strip */}
      <div
        role="tablist"
        aria-label={`${currentGroup.label} tabs`}
        className={cn(
          "flex w-full items-end gap-1 overflow-x-auto pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          isMultiTab ? "md:gap-1" : "justify-start",
        )}
      >
        {items.map((experience, idx) => {
          const isActive = activeIndex === idx;
          const tone = EXPERIENCE_TONE_STYLES[experience.tone];

          return (
            <motion.button
              key={experience.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(isActive ? null : idx)}
              animate={{ y: isActive ? 0 : 4 }}
              whileHover={{ y: isActive ? 0 : 1 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              style={{ clipPath: getTabClipPath(idx, items.length) }}
              className={cn(
                "relative flex cursor-pointer items-center justify-center pt-2.5 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-opacity focus-visible:outline-none sm:text-[11px]",
                isMultiTab ? "shrink-0 px-4 md:min-w-0 md:flex-1 md:px-2.5" : "shrink-0 px-6",
                tone.surface,
                isActive ? "z-30 opacity-100" : "z-10 opacity-75 hover:opacity-95",
              )}
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap">
                <span className={cn("h-1.5 w-1.5 shrink-0 rounded-[1px]", tone.dot)} aria-hidden="true" />
                <span>{experience.tabLabel}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Panel wrapper with full-height vertical rail docked outside the left edge on desktop */}
      <div className="relative w-full">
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
                    layoutId="experience-category-desktop-rail"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-primary-dark shadow-xs"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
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
            />
          ) : (
            <motion.div
              key="closed-folder-bar"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: SMOOTH_EASE }}
              className="w-full rounded-b-2xl border border-border bg-card/90 px-6 py-5 text-center text-xs font-medium text-text-muted"
            >
              Select a tab above to view {currentGroup.label.toLowerCase()} details.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
