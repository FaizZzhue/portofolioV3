"use client";

import { motion } from "framer-motion";
import { AMBIENT_METEORS, METEOR_EASE, SMOOTH_EASE } from "@/constants/motion";

interface MeteorGlowProps {
  isMeteor: boolean;
  isIdle: boolean;
  isTransitioning: boolean;
}

export const MeteorGlow = ({ isMeteor, isIdle, isTransitioning }: MeteorGlowProps) => {
  const glowAnimate = isMeteor
    ? { x: 0, y: 0, scale: [0.45, 0.82, 1.18, 1], opacity: [0, 1, 0.88, 0.92] }
    : isIdle
      ? { x: 0, y: 0, scale: [1, 1.12, 0.98, 1.07, 1], opacity: [0.78, 1, 0.82, 0.95, 0.84] }
      : { x: 0, y: 0, scale: 1, opacity: 0.86 };

  const glowTransition = isMeteor
    ? { duration: 0.78, ease: METEOR_EASE }
    : isIdle
      ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" as const }
      : { duration: 0.65, ease: SMOOTH_EASE };

  return (
    <>
      {/* Companion mini-meteors streaking softly across the background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {AMBIENT_METEORS.map((meteor) => (
          <motion.div
            key={meteor.id}
            style={{ left: meteor.startX, top: meteor.startY }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={
              isTransitioning
                ? { opacity: 0 }
                : {
                    x: [0, meteor.travelX],
                    y: [0, meteor.travelY],
                    opacity: [0, meteor.peakOpacity, meteor.peakOpacity * 0.75, 0],
                  }
            }
            transition={
              isTransitioning
                ? { duration: 0.35 }
                : {
                    duration: meteor.duration,
                    delay: meteor.delay,
                    repeat: Infinity,
                    repeatDelay: 0.85,
                    ease: METEOR_EASE,
                  }
            }
            className="absolute flex items-center will-change-transform"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(236,72,153,0.9)]" />
            <span
              style={{
                width: `${meteor.trailWidth}px`,
                background:
                  "linear-gradient(90deg, rgba(236,72,153,0.7) 0%, rgba(249,168,212,0.35) 55%, transparent 100%)",
              }}
              className="h-[2px] origin-left -rotate-[42deg] rounded-full blur-[1px]"
            />
          </motion.div>
        ))}
      </div>

      {/* Primary meteor streaking to center and settling as a round pink glow */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "52vw", y: "-46vh", scale: 0.45, opacity: 0 }}
        animate={glowAnimate}
        transition={glowTransition}
        className="pointer-events-none absolute flex items-center justify-center will-change-transform"
      >
        <motion.div
          initial={{ scaleX: 0.5, opacity: 0 }}
          animate={isMeteor ? { scaleX: [0.5, 1.6, 0.25], opacity: [0, 0.95, 0.75, 0] } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.68, ease: METEOR_EASE }}
          style={{
            background:
              "linear-gradient(90deg, rgba(190,24,93,0.75) 0%, rgba(236,72,153,0.6) 35%, rgba(249,168,212,0.3) 72%, transparent 100%)",
          }}
          className="absolute left-1/2 h-16 w-[300px] origin-left -rotate-[42deg] rounded-full blur-xl"
        />

        <div className="h-[420px] w-[420px] rounded-full bg-gradient-to-br from-primary-light/65 via-primary/45 to-primary-dark/40 blur-3xl dark:from-primary/50 dark:via-primary-dark/40 dark:to-primary/25 sm:h-[520px] sm:w-[520px]" />

        <motion.div
          animate={
            isMeteor
              ? { opacity: [0.4, 1, 0.65, 0], scale: [0.8, 1.15, 0.9, 0.5] }
              : { opacity: 0, scale: 0.5 }
          }
          transition={{ duration: 0.75, ease: METEOR_EASE }}
          className="absolute h-24 w-24 rounded-full bg-primary/85 blur-xl"
        />
      </motion.div>
    </>
  );
};
