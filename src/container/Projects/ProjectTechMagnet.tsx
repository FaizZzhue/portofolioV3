"use client";

import { useState, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExtendedTechIcon } from "@/components/ui/ExtendedTechIcon";
import { MAGNET_SPRING, SMOOTH_EASE } from "@/constants/motion";
import type { ProjectFloatingTech } from "@/types/portfolio";

interface ProjectTechMagnetProps {
  tech: ProjectFloatingTech;
  index: number;
  dimmed: boolean;
  zIndex: number;
  constraintsRef: RefObject<HTMLDivElement | null>;
  onBringToFront: (key: string) => void;
}

export const ProjectTechMagnet = ({ tech, index, dimmed, zIndex, constraintsRef, onBringToFront }: ProjectTechMagnetProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const dx = 8 + (index % 4) * 4;
  const dy = 10 + ((index + 2) % 3) * 5;
  const rot = 4 + (index % 3) * 2;
  const duration = 6.2 + (index % 5) * 1.1;
  const shouldDrift = !prefersReducedMotion && !dimmed && !isDragging && !isHovered;

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        setIsDragging(true);
        onBringToFront(`tech-${tech.name}`);
      }}
      onDragEnd={() => setIsDragging(false)}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={(event) => event.stopPropagation()}
      style={{ left: `${tech.xPct}%`, top: `${tech.yPct}%`, zIndex: isHovered || isDragging ? Math.max(zIndex, 45) : zIndex }}
      className="group pointer-events-auto absolute cursor-grab touch-none select-none active:cursor-grabbing"
    >
      <motion.div
        layoutId={prefersReducedMotion ? undefined : `project-tech-${tech.name}`}
        animate={
          dimmed
            ? { opacity: 0.25, scale: 0.9, x: 0, y: 0, rotate: 0 }
            : shouldDrift
              ? {
                  opacity: 0.95,
                  scale: 1,
                  x: [0, dx, -dx / 2, 0],
                  y: [0, -dy, dy, 0],
                  rotate: [-rot, rot, -rot],
                }
              : { opacity: 1, scale: isDragging ? 1.14 : isHovered ? 1.08 : 1, x: 0, y: 0, rotate: 0 }
        }
        transition={
          shouldDrift
            ? {
                layout: MAGNET_SPRING,
                opacity: { duration: 0.3, ease: SMOOTH_EASE },
                scale: { duration: 0.3, ease: SMOOTH_EASE },
                x: { duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: tech.floatDelay },
                y: { duration: duration * 0.92, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: tech.floatDelay * 0.7 },
                rotate: { duration: duration * 1.1, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: tech.floatDelay },
              }
            : { layout: MAGNET_SPRING, duration: 0.28, ease: SMOOTH_EASE }
        }
        title={tech.name}
        className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-card/90 p-2.5 shadow-md backdrop-blur-sm transition-shadow hover:border-primary/60 hover:shadow-lg dark:border-primary/30 dark:bg-card/85"
      >
        <ExtendedTechIcon name={tech.name} />
        <span className="pointer-events-none absolute -bottom-7 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 dark:bg-pink-100 dark:text-zinc-900">
          {tech.name}
        </span>
      </motion.div>
    </motion.div>
  );
};
