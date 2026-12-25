"use client";

import { useState, type PointerEvent } from "react";
import { INITIAL_CARD_TILT } from "@/constants/motion";
import type { CardTiltState } from "@/types/intro";

const MAX_TILT_DEG = 18;

export function useCardTilt() {
  const [tilt, setTilt] = useState<CardTiltState>(INITIAL_CARD_TILT);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - py) * MAX_TILT_DEG,
      rotateY: (px - 0.5) * MAX_TILT_DEG,
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => setTilt(INITIAL_CARD_TILT);

  return { tilt, handlePointerMove, handlePointerLeave };
}
