"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

export interface StrokeTextProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  accentWords?: readonly string[];
  fillColor?: string;
  strokeColor?: string;
  accentFillColor?: string;
  accentStrokeColor?: string;
  strokeWidth?: number;
  stagger?: number;
  className?: string;
}

export const StrokeText = ({ text, id, as: Tag = "h2", accentWords = [], fillColor, strokeColor, accentFillColor, accentStrokeColor, strokeWidth = 1.6, stagger = 0.08, className }: StrokeTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { mounted, safeIsDark } = useHydratedTheme();
  const isInView = useInView(rootRef, { once: true, amount: 0.35 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const accentSet = useMemo(
    () => new Set(accentWords.map((word) => word.toLowerCase())),
    [accentWords],
  );

  const resolvedFill = fillColor ?? (safeIsDark ? "#f8f4f6" : "#1a1a2e");
  const resolvedStroke = strokeColor ?? (safeIsDark ? "#f472b6" : "#be185d");
  const resolvedAccentFill = accentFillColor ?? (safeIsDark ? "#f472b6" : "#be185d");
  const resolvedAccentStroke = accentStrokeColor ?? (safeIsDark ? "#fbcfe8" : "#ec4899");

  if (!mounted || prefersReducedMotion) {
    return (
      <div ref={rootRef} className="inline-block max-w-full">
        <Tag
          id={id}
          style={{ color: resolvedFill }}
          className={cn("inline-flex flex-wrap justify-center gap-x-[0.26em] gap-y-1", className)}
        >
          {words.map((word, idx) => {
            const isAccent = accentSet.has(word.replace(/[^a-z0-9]/gi, "").toLowerCase());
            return (
              <span key={`${word}-${idx}`} style={{ color: isAccent ? resolvedAccentFill : resolvedFill }}>
                {word}
              </span>
            );
          })}
        </Tag>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="inline-block max-w-full">
      <Tag
        id={id}
        className={cn("inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-1", className)}
      >
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[^a-z0-9]/gi, "").toLowerCase();
          const isAccent = accentSet.has(cleanWord);
          const isHovered = hoveredIndex === idx;
          const wordFill = isAccent ? resolvedAccentFill : resolvedFill;
          const wordStroke = isAccent ? resolvedAccentStroke : resolvedStroke;
          const delay = idx * stagger;

          return (
            <motion.span
              key={`${word}-${idx}`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
              initial={{ opacity: 0, y: 18 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: isHovered ? 1.035 : 1 }
                  : { opacity: 0, y: 18 }
              }
              transition={{
                opacity: { duration: 0.4, delay, ease: SMOOTH_EASE },
                y: { duration: 0.45, delay, ease: SMOOTH_EASE },
                scale: { type: "spring", stiffness: 360, damping: 24 },
              }}
              className="relative inline-block cursor-default select-none whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                style={{
                  color: "transparent",
                  WebkitTextStroke: `${strokeWidth}px ${wordStroke}`,
                }}
                className="block"
              >
                {word}
              </span>

              <motion.span
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={
                  isInView
                    ? {
                        clipPath: isHovered ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 0%)",
                      }
                    : { clipPath: "inset(100% 0% 0% 0%)" }
                }
                transition={{
                  duration: isHovered ? 0.26 : 0.62,
                  delay: isHovered ? 0 : delay + 0.22,
                  ease: SMOOTH_EASE,
                }}
                style={{ color: wordFill }}
                className="pointer-events-none absolute inset-0 block"
              >
                {word}
              </motion.span>
            </motion.span>
          );
        })}
      </Tag>
    </div>
  );
};
