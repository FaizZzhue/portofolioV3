"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { TEAR_TICKET_CONFIG } from "@/constants/ui";

interface UseTearTicketOptions {
  onTear: () => void;
}

export function useTearTicket({ onTear }: UseTearTicketOptions) {
  const prefersReducedMotion = useReducedMotion();
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [tornOut, setTornOut] = useState(false);
  const dragRef = useRef<{ startX: number; moved: number } | null>(null);

  const progress = Math.min(1, Math.max(0, dragX / TEAR_TICKET_CONFIG.threshold));

  const completeTear = () => {
    if (tornOut) return;
    setTornOut(true);
    setIsDragging(false);
    window.setTimeout(onTear, prefersReducedMotion ? 80 : 340);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (tornOut) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic or already-released touch pointers on mobile browsers.
    }
    dragRef.current = { startX: event.clientX, moved: 0 };
    setIsDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || tornOut) return;
    const deltaX = Math.max(0, Math.min(TEAR_TICKET_CONFIG.maxDragX, event.clientX - drag.startX));
    drag.moved = Math.max(drag.moved, Math.abs(event.clientX - drag.startX));
    setDragX(deltaX);
    if (deltaX >= TEAR_TICKET_CONFIG.threshold) {
      dragRef.current = null;
      completeTear();
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore already-released touch pointers on mobile browsers.
    }
    if (tornOut) return;
    setIsDragging(false);
    if (drag && drag.moved < 8) {
      completeTear();
      return;
    }
    setDragX(0);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      completeTear();
    }
  };

  return {
    prefersReducedMotion,
    progress,
    isDragging,
    tornOut,
    stubTransform: {
      x: tornOut ? 132 : dragX,
      y: tornOut ? 26 : progress * 8,
      rotate: tornOut ? 18 : progress * 11,
      opacity: tornOut ? 0 : 1,
    },
    stubHandlers: {
      onKeyDown,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}
