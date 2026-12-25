"use client";

import { useState, type RefObject } from "react";
import { motion, useMotionValue, useReducedMotion, type MotionStyle } from "framer-motion";
import { TechBrandIcon } from "@/components/ui/TechBrandIcon";
import { cn } from "@/lib/utils";
import type { HeroTechItem } from "@/types/hero";

interface DraggableTechTileProps {
  tech: HeroTechItem;
  tileIndex: number;
  revealed: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
  visualMotion?: MotionStyle;
}

export const DraggableTechTile = ({ tech, tileIndex, revealed, constraintsRef, visualMotion }: DraggableTechTileProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);

  // Shared MotionValues lock the back solid tile (z-10) and front outline tile (z-30) in real-time
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const shouldFloat = revealed && !prefersReducedMotion && !isDragging;
  const scatterHidden = { x: tech.scatterFrom.x, y: tech.scatterFrom.y, scale: 0.3, opacity: 0 };
  const scatterRest = { x: 0, y: 0, scale: 1, opacity: 1 };
  const scatterTransition = {
    type: "spring" as const,
    stiffness: 110,
    damping: 16,
    mass: 0.85,
    delay: revealed && !prefersReducedMotion ? 0.06 + tileIndex * 0.055 : 0,
  };
  const floatTarget = shouldFloat
    ? { x: [...tech.driftX], y: [...tech.driftY], rotate: [...tech.rotateKeys] }
    : { x: 0, y: 0, rotate: isDragging ? 0 : tech.initialRotate };
  const floatTransition = {
    duration: tech.duration,
    repeat: shouldFloat ? Infinity : 0,
    ease: "easeInOut" as const,
    delay: shouldFloat ? 0.55 + tileIndex * 0.05 : 0,
  };
  const activeScale = isDragging ? 1.12 : 1;

  return (
    <>
      {/* Back solid layer (z-10): naturally occluded wherever the z-20 portrait cutout overlaps */}
      <motion.div
        aria-hidden="true"
        style={{ ...visualMotion, x: dragX, y: dragY }}
        animate={{ scale: activeScale }}
        transition={{ duration: 0.15 }}
        className={cn("pointer-events-none absolute z-10 select-none", tech.positionClass)}
      >
        <motion.div
          initial={prefersReducedMotion ? scatterRest : scatterHidden}
          animate={revealed || prefersReducedMotion ? scatterRest : scatterHidden}
          transition={scatterTransition}
        >
          <motion.div
            initial={{ x: 0, y: 0, rotate: tech.initialRotate }}
            animate={floatTarget}
            transition={floatTransition}
            className={cn(
              "flex items-center justify-center rounded-2xl border border-primary/25 bg-card/95 shadow-[0_14px_30px_rgba(190,24,93,0.12),0_2px_6px_rgba(26,26,46,0.06)] ring-1 ring-white dark:shadow-[0_14px_34px_rgba(236,72,153,0.22)] dark:ring-primary/20",
              isDragging && "shadow-[0_22px_40px_rgba(190,24,93,0.24)] ring-primary/40",
              tech.sizeClass,
            )}
          >
            <TechBrandIcon id={tech.id} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Front transparent outline layer (z-30): owns drag and reveals stroke-only contour over portrait */}
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.12}
        dragMomentum={false}
        whileHover={{ scale: 1.06 }}
        whileDrag={{ scale: 1.12 }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        style={{ ...visualMotion, x: dragX, y: dragY, zIndex: isDragging ? 40 : 30 }}
        className={cn("pointer-events-auto absolute cursor-grab touch-none select-none active:cursor-grabbing", tech.positionClass)}
      >
        <motion.div
          initial={prefersReducedMotion ? scatterRest : scatterHidden}
          animate={revealed || prefersReducedMotion ? scatterRest : scatterHidden}
          transition={scatterTransition}
        >
          <motion.div
            initial={{ x: 0, y: 0, rotate: tech.initialRotate }}
            animate={floatTarget}
            transition={floatTransition}
            title={`${tech.label} (drag to move)`}
            aria-label={`${tech.label} — drag to reposition`}
            className={cn(
              "flex items-center justify-center rounded-2xl border-[1.5px] border-primary-dark/65 bg-transparent dark:border-primary/75",
              tech.sizeClass,
            )}
          >
            <span className="opacity-25">
              <TechBrandIcon id={tech.id} />
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};
