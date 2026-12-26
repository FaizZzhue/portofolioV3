"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExtendedTechIcon } from "@/components/ui/ExtendedTechIcon";
import { SMOOTH_EASE } from "@/constants/motion";
import { ABOUT_SLIDE_FLOAT_OFFSETS } from "@/constants/ui";

interface AboutSlideSkillsProps {
  slideId: string;
  stack: readonly string[];
}

export const AboutSlideSkills = ({ slideId, stack }: AboutSlideSkillsProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slideId}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -16 }}
        transition={{ duration: 0.4, ease: SMOOTH_EASE }}
        className="mx-auto grid w-fit grid-cols-3 justify-items-center gap-3.5 sm:grid-cols-4 sm:gap-5 lg:mr-0 lg:ml-auto lg:grid-cols-2 lg:gap-5"
      >
        {stack.map((tech, idx) => {
          const offsetY = ABOUT_SLIDE_FLOAT_OFFSETS[idx % ABOUT_SLIDE_FLOAT_OFFSETS.length];

          return (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 18, scale: 0.84 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: [offsetY, offsetY - 6, offsetY],
                    }
              }
              transition={{
                opacity: { duration: 0.35, delay: idx * 0.06, ease: SMOOTH_EASE },
                scale: { duration: 0.4, delay: idx * 0.06, ease: SMOOTH_EASE },
                y: prefersReducedMotion
                  ? { duration: 0.3 }
                  : {
                      duration: 3.4 + (idx % 3) * 0.55,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.2,
                    },
              }}
              whileHover={{ scale: 1.12, y: offsetY - 8 }}
              className="group relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/55 bg-white/90 p-2.5 shadow-[0_16px_34px_rgba(190,24,93,0.16)] backdrop-blur-md transition-shadow hover:z-30 hover:shadow-[0_20px_42px_rgba(236,72,153,0.3)] focus-within:z-30 sm:h-16 sm:w-16 sm:p-3 lg:h-20 lg:w-20 lg:p-3.5 xl:h-24 xl:w-24 xl:p-4 dark:border-primary/35 dark:bg-card/90 dark:shadow-[0_16px_36px_rgba(0,0,0,0.52)]"
            >
              <ExtendedTechIcon name={tech} />
              <span className="pointer-events-none absolute -bottom-8 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#18181b] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 dark:bg-pink-100 dark:text-[#18181b]">
                {tech}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
};
