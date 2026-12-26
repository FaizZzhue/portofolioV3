"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

export interface ShinyTextProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  color?: string;
  shineColor?: string;
  speed?: number;
  className?: string;
}

export const ShinyText = ({ text, id, as: Tag = "h2", color, shineColor, speed = 3, className }: ShinyTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { mounted, safeIsDark } = useHydratedTheme();
  const isInView = useInView(rootRef, { once: true, amount: 0.35 });

  const resolvedBase = color ?? (safeIsDark ? "#f8f4f6" : "#1a1a2e");
  const resolvedShine = shineColor ?? (safeIsDark ? "#f472b6" : "#ec4899");
  const highlightMid = safeIsDark ? "#fbcfe8" : "#fdf2f8";

  if (!mounted || prefersReducedMotion) {
    return (
      <div ref={rootRef} className="inline-block max-w-full">
        <Tag id={id} style={{ color: resolvedBase }} className={className}>
          {text}
        </Tag>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="inline-block max-w-full">
      <Tag id={id} className={cn("inline-block", className)}>
        <motion.span
          initial={{ opacity: 0, y: 14, backgroundPosition: "120% 50%" }}
          animate={
            isInView
              ? { opacity: 1, y: 0, backgroundPosition: ["120% 50%", "-120% 50%"] }
              : { opacity: 0, y: 14, backgroundPosition: "120% 50%" }
          }
          transition={{
            opacity: { duration: 0.45, ease: SMOOTH_EASE },
            y: { duration: 0.45, ease: SMOOTH_EASE },
            backgroundPosition: {
              duration: speed,
              repeat: Infinity,
              repeatDelay: 0.8,
              ease: "linear",
            },
          }}
          style={{
            backgroundImage: `linear-gradient(115deg, ${resolvedBase} 34%, ${resolvedShine} 47%, ${highlightMid} 50%, ${resolvedShine} 53%, ${resolvedBase} 66%)`,
            backgroundSize: "240% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
          }}
          className="inline-block select-none"
        >
          {text}
        </motion.span>
      </Tag>
    </div>
  );
};
