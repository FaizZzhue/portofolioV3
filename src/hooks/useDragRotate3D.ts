"use client";

import { useRef, useState, type PointerEvent } from "react";

interface UseDragRotate3DOptions {
  initialX?: number;
  initialY?: number;
  maxTiltX?: number;
  sensitivity?: number;
  onClick?: () => void;
}

export const useDragRotate3D = ({ initialX = 4, initialY = -4, maxTiltX = 28, sensitivity = 0.45, onClick }: UseDragRotate3DOptions) => {
  const [rotation, setRotation] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; lastX: number; lastY: number; moved: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic or already-released touch pointers on mobile browsers.
    }
    dragRef.current = { startX: event.clientX, startY: event.clientY, lastX: event.clientX, lastY: event.clientY, moved: 0 };
    setIsDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.lastX;
    const dy = event.clientY - drag.lastY;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.moved += Math.hypot(dx, dy);

    setRotation((prev) => ({
      x: Math.max(-maxTiltX, Math.min(maxTiltX, prev.x - dy * sensitivity * 0.65)),
      y: prev.y + dx * sensitivity,
    }));
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    setIsDragging(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore already-released touch pointers on mobile browsers.
    }
    if (drag && drag.moved < 6) {
      onClick?.();
    }
  };

  return {
    rotation,
    isDragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
};
