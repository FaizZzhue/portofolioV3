"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { buildWordEntries } from "@/lib/text";
import { cn } from "@/lib/utils";

export interface SplitTextProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  effect?: "rise" | "wave";
  trigger?: "view" | "mount";
  hoverEffect?: "wave" | "none";
  color?: string;
  accentColor?: string;
  stagger?: number;
  className?: string;
}

export const SplitText = ({ text, id, as: Tag = "h2", effect = "rise", trigger = "view", hoverEffect = "wave", color, accentColor, stagger = 0.028, className }: SplitTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { mounted, safeIsDark } = useHydratedTheme();
  const isInView = useInView(rootRef, { once: true, amount: 0.35 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const wordEntries = useMemo(() => buildWordEntries(text), [text]);
  const resolvedColor = color ?? (safeIsDark ? "#f8f4f6" : "#1a1a2e");
  const resolvedAccent = accentColor ?? (safeIsDark ? "#f472b6" : "#be185d");
  const shouldReveal = trigger === "mount" || isInView;

  if (!mounted || prefersReducedMotion) {
    return (
      <div ref={rootRef} className="inline-block max-w-full">
        <Tag id={id} style={{ color: resolvedColor }} className={cn("inline-flex flex-wrap justify-center", className)}>
          {text}
        </Tag>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      onMouseLeave={() => setHoveredIdx(null)}
      className="inline-block max-w-full [perspective:700px]"
    >
      <Tag id={id} className={cn("inline-flex flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-1", className)}>
        {wordEntries.map(({ word, start }, wordIdx) => (
          <span key={`${word}-${wordIdx}`} className="inline-flex whitespace-nowrap py-0.5">
            {word.split("").map((char, offset) => {
              const charIdx = start + offset;
              const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - charIdx);
              const waveLift = hoverEffect === "wave" && dist <= 2 ? -(8 - dist * 2.5) : 0;
              const isHighlighted = hoverEffect === "wave" && dist <= 1;

              const initialMotion =
                effect === "wave"
                  ? { opacity: 0, y: charIdx % 2 === 0 ? 22 : -18, rotateZ: charIdx % 2 === 0 ? -6 : 6 }
                  : { opacity: 0, y: 28, rotateX: -36 };

              return (
                <motion.span
                  key={`${char}-${charIdx}`}
                  onMouseEnter={() => {
                    if (hoverEffect === "wave") setHoveredIdx(charIdx);
                  }}
                  initial={initialMotion}
                  animate={
                    shouldReveal
                      ? {
                          opacity: 1,
                          y: waveLift,
                          rotateX: 0,
                          rotateZ: 0,
                          color: isHighlighted ? resolvedAccent : resolvedColor,
                        }
                      : initialMotion
                  }
                  transition={{
                    opacity: { duration: 0.36, delay: charIdx * stagger, ease: SMOOTH_EASE },
                    y:
                      hoveredIdx !== null
                        ? { type: "spring", stiffness: 420, damping: 22 }
                        : { duration: 0.44, delay: charIdx * stagger, ease: SMOOTH_EASE },
                    rotateX: { duration: 0.44, delay: charIdx * stagger, ease: SMOOTH_EASE },
                    rotateZ: { duration: 0.44, delay: charIdx * stagger, ease: SMOOTH_EASE },
                    color: { duration: 0.18 },
                  }}
                  className="inline-block cursor-default select-none"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </Tag>
    </div>
  );
};
