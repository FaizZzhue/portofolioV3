"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExtendedTechIcon } from "@/components/ui/ExtendedTechIcon";
import { SMOOTH_EASE } from "@/constants/motion";

interface ProjectDetailFloatingTechsProps {
  stack: readonly string[];
}

export const ProjectDetailFloatingTechs = ({ stack }: ProjectDetailFloatingTechsProps) => {
  const prefersReducedMotion = useReducedMotion();
  const boundsRef = useRef<HTMLDivElement>(null);
  const [draggingTech, setDraggingTech] = useState<string | null>(null);

  return (
    <div ref={boundsRef} className="flex flex-wrap items-center justify-center gap-6 py-4 sm:gap-8">
      {stack.map((tech, idx) => {
        const dx = 5 + (idx % 3) * 3;
        const dy = 7 + ((idx + 1) % 3) * 3;
        const rot = 4 + (idx % 3) * 2;
        const isDragging = draggingTech === tech;
        const shouldDrift = !prefersReducedMotion && !isDragging;

        return (
          <motion.div
            key={tech}
            drag
            dragConstraints={boundsRef}
            dragMomentum={false}
            dragElastic={0.14}
            onDragStart={() => setDraggingTech(tech)}
            onDragEnd={() => setDraggingTech(null)}
            className="group relative z-10 cursor-grab touch-none select-none hover:z-30 active:cursor-grabbing"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: 14 }}
              animate={
                shouldDrift
                  ? {
                      opacity: 1,
                      scale: 1,
                      x: [0, dx, -dx * 0.6, 0],
                      y: [0, -dy, dy * 0.7, 0],
                      rotate: [-rot, rot, -rot],
                    }
                  : { opacity: 1, scale: isDragging ? 1.14 : 1, x: 0, y: 0, rotate: 0 }
              }
              whileHover={prefersReducedMotion ? undefined : { scale: 1.16 }}
              transition={
                shouldDrift
                  ? {
                      opacity: { duration: 0.35, delay: idx * 0.05, ease: SMOOTH_EASE },
                      scale: { duration: 0.35, delay: idx * 0.05, ease: SMOOTH_EASE },
                      x: { duration: 5.4 + (idx % 4) * 0.9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: idx * 0.25 },
                      y: { duration: 4.8 + (idx % 3) * 0.8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: idx * 0.2 },
                      rotate: { duration: 6.2 + (idx % 3) * 0.9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: idx * 0.15 },
                    }
                  : { duration: 0.25, ease: SMOOTH_EASE }
              }
              className="relative flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14"
            >
              <ExtendedTechIcon name={tech} />
              <span className="pointer-events-none absolute -bottom-7 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 dark:bg-pink-100 dark:text-zinc-900">
                {tech}
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};
