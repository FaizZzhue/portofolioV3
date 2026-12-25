"use client";

import { motion } from "framer-motion";
import { HoloCard } from "@/components/ui/HoloCard";
import { SMOOTH_EASE } from "@/constants/motion";
import { PROFILE } from "@/constants/profile";

interface IntroCardStageProps {
  isIdle: boolean;
  isTransitioning: boolean;
  portraitSrc: string;
}

export const IntroCardStage = ({ isIdle, isTransitioning, portraitSrc }: IntroCardStageProps) => (
  <motion.div
    initial={{ y: -220, opacity: 0, scale: 0.86, rotate: -10 }}
    animate={
      isTransitioning
        ? { y: 0, opacity: 0, scale: 2.45, rotate: 0 }
        : { y: 0, opacity: 1, scale: 1, rotate: 0 }
    }
    transition={
      isTransitioning
        ? { duration: 0.82, ease: SMOOTH_EASE }
        : { type: "spring", stiffness: 170, damping: 18, mass: 0.9 }
    }
    style={{ perspective: 1000 }}
    className="relative z-10 will-change-transform"
  >
    <motion.div
      animate={
        isIdle
          ? { y: [0, -10, 4, -7, 0], rotateX: [0, 5, -4, 3, 0], rotateY: [0, -7, 6, -4, 0] }
          : { y: 0, rotateX: 0, rotateY: 0 }
      }
      transition={
        isIdle
          ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.35, ease: SMOOTH_EASE }
      }
      className="rounded-3xl"
    >
      <HoloCard
        handle={PROFILE.handle}
        fullName={PROFILE.fullName}
        role={PROFILE.role}
        portraitPath={portraitSrc}
        shimmerActive={isIdle}
      />
    </motion.div>
  </motion.div>
);
