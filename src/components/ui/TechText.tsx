"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

const SPECK_OFFSETS = [
  "-top-2 -left-1.5",
  "-top-2.5 right-0",
  "bottom-0 -left-2",
  "-bottom-2 -right-1",
] as const;

const buildWordEntries = (input: string) => {
  const words = input.split(" ");
  return words.reduce<Array<{ word: string; start: number }>>((acc, word) => {
    const prev = acc[acc.length - 1];
    const start = prev ? prev.start + prev.word.length + 1 : 0;
    acc.push({ word, start });
    return acc;
  }, []);
};

export interface TechTextProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  color?: string;
  accentColor?: string;
  outlineStyle?: "dashed" | "solid";
  draggable?: boolean;
  clickKick?: boolean;
  intro?: "type" | "assemble" | "metrics" | "none";
  sweep?: boolean;
  className?: string;
}

export const TechText = ({ text, id, as: Tag = "h2", color, accentColor, outlineStyle = "dashed", draggable = true, clickKick = true, intro = "assemble", sweep = true, className }: TechTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { mounted, safeIsDark } = useHydratedTheme();
  const isInView = useInView(rootRef, { once: true, amount: 0.4 });

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [kickedMap, setKickedMap] = useState<Record<number, number>>({});

  const resolvedColor = color ?? (safeIsDark ? "#f8f4f6" : "#1a1a2e");
  const resolvedAccent = accentColor ?? (safeIsDark ? "#f472b6" : "#be185d");

  const wordEntries = useMemo(() => buildWordEntries(text), [text]);

  const triggerKick = (charIndex: number) => {
    if (!clickKick || prefersReducedMotion) return;
    setKickedMap((prev) => ({ ...prev, [charIndex]: (prev[charIndex] ?? 0) + 1 }));
  };

  if (!mounted || prefersReducedMotion) {
    return (
      <div ref={rootRef} className="inline-block">
        <Tag id={id} style={{ color: resolvedColor }} className={cn("inline-flex flex-wrap justify-center", className)}>
          {text}
        </Tag>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="relative inline-block max-w-full overflow-x-clip py-2">
      <Tag id={id} className={cn("relative inline-flex flex-wrap items-center justify-center gap-x-[0.34em] gap-y-2", className)}>
        {wordEntries.map(({ word, start: wordStart }, wordIdx) => (
            <span key={`${word}-${wordIdx}`} className="inline-flex items-center whitespace-nowrap">
              {word.split("").map((char, offset) => {
                const charIdx = wordStart + offset;
                const isActive = hoveredIdx === charIdx;
                const kickCount = kickedMap[charIdx] ?? 0;
                const kickDir = charIdx % 2 === 0 ? 1 : -1;

                const introInitial =
                  intro === "assemble"
                    ? { opacity: 0, y: charIdx % 2 === 0 ? -16 : 16, scale: 0.88 }
                    : intro === "type" || intro === "metrics"
                      ? { opacity: 0, y: 8 }
                      : { opacity: 1, y: 0 };

                return (
                  <motion.span
                    key={`${char}-${charIdx}`}
                    drag={draggable}
                    dragSnapToOrigin
                    dragElastic={0.25}
                    onMouseEnter={() => setHoveredIdx(charIdx)}
                    onMouseLeave={() => setHoveredIdx((prev) => (prev === charIdx ? null : prev))}
                    onClick={() => triggerKick(charIdx)}
                    initial={introInitial}
                    animate={
                      isInView
                        ? {
                            opacity: 1,
                            y: kickCount > 0 ? [0, -14, 0] : 0,
                            rotate: kickCount > 0 ? [0, kickDir * 14, 0] : 0,
                            scale: isActive ? 1.08 : 1,
                          }
                        : introInitial
                    }
                    transition={{
                      opacity: { duration: 0.32, delay: charIdx * 0.024, ease: SMOOTH_EASE },
                      y: kickCount > 0 ? { duration: 0.42, ease: SMOOTH_EASE } : { duration: 0.36, delay: charIdx * 0.024, ease: SMOOTH_EASE },
                      rotate: { duration: 0.42, ease: SMOOTH_EASE },
                      scale: { type: "spring", stiffness: 360, damping: 24 },
                    }}
                    style={{
                      color: isActive ? "transparent" : resolvedColor,
                      WebkitTextStroke: isActive ? `1.5px ${resolvedAccent}` : "0px transparent",
                    }}
                    className={cn(
                      "relative inline-block touch-pan-y px-[1px] select-none transition-colors duration-150",
                      draggable ? "cursor-grab active:cursor-grabbing" : "cursor-pointer",
                    )}
                  >
                    {char}

                    {isActive && (
                      <>
                        <span
                          aria-hidden="true"
                          style={{ borderColor: resolvedAccent, borderStyle: outlineStyle }}
                          className="pointer-events-none absolute -inset-x-1 -inset-y-1 z-20 rounded-[4px] border"
                        >
                          <span style={{ backgroundColor: resolvedAccent }} className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5" />
                          <span style={{ backgroundColor: resolvedAccent }} className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5" />
                          <span style={{ backgroundColor: resolvedAccent }} className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5" />
                          <span style={{ backgroundColor: resolvedAccent }} className="absolute -right-[3px] -bottom-[3px] h-1.5 w-1.5" />
                        </span>

                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: resolvedAccent }}
                          className="pointer-events-none absolute -top-5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-[3px] px-1 py-[1px] font-mono text-[8px] font-bold tracking-wider text-white shadow-xs"
                        >
                          {`0${charIdx + 1}`.slice(-2)}:{char.charCodeAt(0)}
                        </span>

                        {SPECK_OFFSETS.map((posClass) => (
                          <span
                            key={posClass}
                            aria-hidden="true"
                            style={{ backgroundColor: resolvedAccent }}
                            className={cn("pointer-events-none absolute z-30 h-1 w-1 rounded-full opacity-85", posClass)}
                          />
                        ))}
                      </>
                    )}
                  </motion.span>
                );
              })}
            </span>
          ))}

        {sweep && isInView && (
          <motion.span
            aria-hidden="true"
            initial={{ left: "-8%", opacity: 0 }}
            animate={{ left: ["-8%", "104%"], opacity: [0, 0.85, 0] }}
            transition={{ duration: 2.2, delay: 0.45, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
            style={{ background: `linear-gradient(90deg, transparent, ${resolvedAccent}, transparent)` }}
            className="pointer-events-none absolute inset-y-0 z-10 w-10 blur-[6px]"
          />
        )}
      </Tag>
    </div>
  );
};
