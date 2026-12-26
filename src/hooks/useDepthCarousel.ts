"use client";

import { useEffect, useState } from "react";
import { useReducedMotion, type PanInfo } from "framer-motion";
import { DEPTH_CAROUSEL_AUTOPLAY_MS, DEPTH_CAROUSEL_SWIPE_THRESHOLD } from "@/constants/ui";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";

export function useDepthCarousel(total: number, autoplayMs = DEPTH_CAROUSEL_AUTOPLAY_MS) {
  const prefersReducedMotion = useReducedMotion();
  const { mounted } = useHydratedTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const safeActive = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    if (!mounted || prefersReducedMotion || isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoplayMs);
    return () => window.clearInterval(timer);
  }, [mounted, prefersReducedMotion, isPaused, total, autoplayMs, interactionTick]);

  const goTo = (nextIdx: number) => {
    if (total <= 0) return;
    setActiveIndex(((nextIdx % total) + total) % total);
    setInteractionTick((prev) => prev + 1);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsPaused(false);
    if (info.offset.x <= -DEPTH_CAROUSEL_SWIPE_THRESHOLD) {
      goTo(safeActive + 1);
    } else if (info.offset.x >= DEPTH_CAROUSEL_SWIPE_THRESHOLD) {
      goTo(safeActive - 1);
    }
  };

  return {
    prefersReducedMotion,
    safeActive,
    goTo,
    handleDragEnd,
    pauseHandlers: {
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => setIsPaused(false),
      onPointerDown: () => setIsPaused(true),
      onPointerUp: () => setIsPaused(false),
      onPointerCancel: () => setIsPaused(false),
    },
  };
}
