"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ACTIVITY_LIGHT_BEAMS } from "@/constants/activities";
import { cn } from "@/lib/utils";

interface VerticalLightBeamsProps {
  isDark?: boolean;
  className?: string;
}

export const VerticalLightBeams = ({ isDark = false, className }: VerticalLightBeamsProps) => {
  const prefersReducedMotion = useReducedMotion();

  const beamGradient = isDark
    ? "linear-gradient(180deg, transparent 0%, rgba(251,207,232,0.22) 38%, rgba(244,114,182,0.72) 82%, rgba(255,255,255,0.85) 100%)"
    : "linear-gradient(180deg, transparent 0%, rgba(244,114,182,0.18) 38%, rgba(219,39,119,0.52) 85%, rgba(190,24,93,0.68) 100%)";

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}>
      {ACTIVITY_LIGHT_BEAMS.map((beam, idx) => (
        <div
          key={idx}
          style={{ left: `${beam.leftPct}%` }}
          className={cn(
            "absolute inset-y-0 w-px",
            isDark ? "bg-pink-200/[0.06]" : "bg-primary-dark/[0.07]",
          )}
        >
          {!prefersReducedMotion && (
            <motion.span
              style={{
                height: beam.height,
                background: beamGradient,
                opacity: beam.opacity,
              }}
              initial={{ y: -beam.height }}
              animate={{ y: ["calc(-20vh)", "calc(115vh)"] }}
              transition={{
                duration: beam.duration,
                delay: beam.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-x-0 block w-px rounded-full"
            />
          )}
        </div>
      ))}
    </div>
  );
};
