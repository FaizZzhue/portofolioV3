"use client";

import { motion, type MotionValue } from "framer-motion";

interface HeroAmbientGlowProps {
  opacity: MotionValue<number>;
  reducedMotion: boolean;
}

export const HeroAmbientGlow = ({ opacity, reducedMotion }: HeroAmbientGlowProps) => (
  <motion.div
    aria-hidden="true"
    style={reducedMotion ? undefined : { opacity }}
    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
  >
    <motion.div
      animate={reducedMotion ? undefined : { scale: [1, 1.07, 0.98, 1], opacity: [0.8, 0.95, 0.8] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="h-[420px] w-[420px] rounded-full bg-gradient-to-br from-primary-light/65 via-primary/45 to-primary-dark/40 blur-3xl dark:from-primary/50 dark:via-primary-dark/40 dark:to-primary/25 sm:h-[520px] sm:w-[520px]"
    />
  </motion.div>
);
