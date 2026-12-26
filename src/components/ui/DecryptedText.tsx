"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { DECRYPT_GLYPHS } from "@/constants/ui";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

interface DecryptedTextProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  durationMs?: number;
  replayOnHover?: boolean;
  className?: string;
}

export const DecryptedText = ({ text, id, as: Tag = "h2", durationMs = 780, replayOnHover = true, className }: DecryptedTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();
  const { mounted, safeIsDark } = useHydratedTheme();
  const isInView = useInView(containerRef, { once: true, amount: 0.4 });

  const [revealedCount, setRevealedCount] = useState(text.length);
  const [scrambledChars, setScrambledChars] = useState<string[]>(() => text.split(""));
  const [isAnimating, setIsAnimating] = useState(false);

  const runDecode = useCallback(() => {
    if (prefersReducedMotion || !mounted) return;
    window.cancelAnimationFrame(rafRef.current);

    const chars = text.split("");
    const startTime = performance.now();
    let lastTick = 0;

    setIsAnimating(true);
    setRevealedCount(0);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const locked = Math.floor(progress * chars.length);

      if (now - lastTick >= 36 || progress >= 1) {
        lastTick = now;
        const nextChars = chars.map((ch, idx) => {
          if (ch === " " || idx < locked) return ch;
          if (idx > locked + 4) return ch;
          const glyphIndex = Math.floor((elapsed * 0.04 + idx * 7.3) % DECRYPT_GLYPHS.length);
          return DECRYPT_GLYPHS[glyphIndex] ?? ch;
        });
        setRevealedCount(locked);
        setScrambledChars(nextChars);
      }

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setRevealedCount(chars.length);
        setScrambledChars(chars);
        setIsAnimating(false);
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [text, durationMs, prefersReducedMotion, mounted]);

  useEffect(() => {
    if (!isInView || !mounted || prefersReducedMotion) return;
    const kick = window.requestAnimationFrame(() => runDecode());
    return () => {
      window.cancelAnimationFrame(kick);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, mounted, prefersReducedMotion, runDecode]);

  useEffect(() => () => window.cancelAnimationFrame(rafRef.current), []);

  const accentClass = safeIsDark ? "text-pink-400" : "text-primary-dark";

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        if (replayOnHover && !isAnimating) runDecode();
      }}
      className="inline-block"
    >
      <Tag id={id} className={cn("inline-flex flex-wrap justify-center", className)}>
        {!mounted || prefersReducedMotion || !isAnimating ? (
          text
        ) : (
          scrambledChars.map((ch, idx) => {
            const isLocked = idx < revealedCount;
            const isActiveBand = !isLocked && idx <= revealedCount + 4;
            return (
              <span
                key={`${idx}-${text.length}`}
                className={cn(
                  "transition-colors duration-150",
                  ch === " " && "w-[0.3em]",
                  isActiveBand && cn("font-mono", accentClass),
                )}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            );
          })
        )}
      </Tag>
    </div>
  );
};
