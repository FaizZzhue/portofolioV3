"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { PROFILE } from "@/constants/profile";
import { IntroCardStage } from "@/container/Intro/IntroCardStage";
import { MeteorGlow } from "@/container/Intro/MeteorGlow";
import type { IntroPhase } from "@/types/intro";

interface IntroOverlayProps {
  phase: IntroPhase;
}

export const IntroOverlay = ({ phase }: IntroOverlayProps) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const isMeteor = phase === "meteor";
  const isIdle = phase === "idle";
  const isTransitioning = phase === "transitioning";
  const portraitSrc = PROFILE.avatarPath ?? PROFILE.logoPath;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          role="dialog"
          aria-label="Portfolio intro animation"
          initial={{ opacity: 1 }}
          animate={{ opacity: isTransitioning ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.72, ease: SMOOTH_EASE }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-white dark:bg-[#09090b]"
        >
          <MeteorGlow isMeteor={isMeteor} isIdle={isIdle} isTransitioning={isTransitioning} />
          {!isMeteor && (
            <IntroCardStage isIdle={isIdle} isTransitioning={isTransitioning} portraitSrc={portraitSrc} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
