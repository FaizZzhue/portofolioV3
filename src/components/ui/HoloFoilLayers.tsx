"use client";

import { motion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import type { CardTiltState } from "@/types/intro";

interface HoloFoilLayersProps {
  tilt: CardTiltState;
  shimmerActive: boolean;
}

export const HoloFoilLayers = ({ tilt, shimmerActive }: HoloFoilLayersProps) => (
  <>
    <div
      aria-hidden="true"
      style={{
        background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.85) 0%, rgba(249,168,212,0.42) 30%, rgba(236,72,153,0.22) 58%, rgba(190,24,93,0.14) 86%, transparent 100%)`,
      }}
      className="pointer-events-none absolute inset-0 z-20 mix-blend-multiply dark:opacity-55 dark:mix-blend-screen"
    />
    <div
      aria-hidden="true"
      style={{
        background: `linear-gradient(125deg, transparent 14%, rgba(236,72,153,0.18) ${tilt.glareX - 10}%, rgba(255,255,255,0.7) ${tilt.glareX}%, rgba(190,24,93,0.18) ${tilt.glareX + 12}%, transparent 86%)`,
      }}
      className="pointer-events-none absolute inset-0 z-20"
    />
    {shimmerActive && (
      <motion.div
        aria-hidden="true"
        initial={{ x: "-135%" }}
        animate={{ x: ["-135%", "135%"] }}
        transition={{ duration: 1.55, repeat: Infinity, repeatDelay: 0.2, ease: SMOOTH_EASE }}
        style={{
          background:
            "linear-gradient(112deg, transparent 22%, rgba(249,168,212,0.28) 40%, rgba(255,255,255,0.78) 50%, rgba(236,72,153,0.26) 60%, transparent 78%)",
        }}
        className="pointer-events-none absolute inset-0 z-20"
      />
    )}
  </>
);
