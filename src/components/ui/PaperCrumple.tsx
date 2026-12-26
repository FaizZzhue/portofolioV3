"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion";
import { useIsTouchOrCompact } from "@/hooks/useIsTouchOrCompact";
import { cn } from "@/lib/utils";

export interface PaperCrumpleProps {
  src?: string;
  alt: string;
  fallback?: ReactNode;
  width?: number;
  height?: number;
  sceneHeight?: number;
  creaseStrength?: number;
  crumpleAmount?: number;
  crumpleDuration?: number;
  detail?: number;
  disabled?: boolean;
  dragRadius?: number;
  dragRotation?: number;
  draggable?: boolean;
  foldCount?: number;
  foldSharpness?: number;
  imageFit?: "contain" | "cover";
  lightAngle?: number;
  lightIntensity?: number;
  paperColor?: string;
  paperTexture?: number;
  releaseBehavior?: "restore" | "stay";
  releaseDuration?: number;
  returnToOrigin?: boolean;
  rotation?: number;
  roughness?: number;
  seed?: number;
  shadow?: boolean;
  shadowOpacity?: number;
  wrinkleDepth?: number;
  className?: string;
  onDragMovePoint?: (point: { x: number; y: number }) => void;
  onDragReleasePoint?: (point: { x: number; y: number }) => boolean;
}

export const PaperCrumple = ({ src, alt, fallback, creaseStrength = 0.18, crumpleAmount = 0.85, crumpleDuration = 0.55, disabled = false, dragRotation = 10, draggable = true, imageFit = "contain", lightAngle = -35, paperColor = "#f4f0e8", paperTexture = 0.24, releaseBehavior = "restore", releaseDuration = 0.4, returnToOrigin = true, rotation = -4, shadow = true, shadowOpacity = 0.16, className, onDragMovePoint, onDragReleasePoint }: PaperCrumpleProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { isCoarsePointer } = useIsTouchOrCompact(768);
  const [isCrumpling, setIsCrumpling] = useState(false);
  const [droppedIntoFolder, setDroppedIntoFolder] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dynamicRotate = useTransform(x, [-180, 0, 180], [rotation - dragRotation, rotation, rotation + dragRotation]);

  const crumpleScale = 1 - Math.min(0.28, crumpleAmount * 0.24);

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    onDragMovePoint?.(info.point);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsCrumpling(false);
    const wasDropped = onDragReleasePoint?.(info.point) ?? false;
    if (wasDropped) {
      setDroppedIntoFolder(true);
      window.setTimeout(() => setDroppedIntoFolder(false), 650);
    }
  };

  return (
    <motion.div
      drag={draggable && !disabled && !prefersReducedMotion && !isCoarsePointer}
      dragSnapToOrigin={returnToOrigin && releaseBehavior === "restore"}
      dragElastic={0.45}
      style={{ x, y, rotate: prefersReducedMotion ? rotation : dynamicRotate }}
      animate={
        droppedIntoFolder
          ? { scale: 0.15, opacity: 0 }
          : isCrumpling
            ? { scale: crumpleScale, borderRadius: "24% 32% 28% 22%" }
            : { scale: 1, opacity: 1, borderRadius: "12px" }
      }
      transition={{
        duration: isCrumpling ? crumpleDuration * 0.55 : releaseDuration,
        ease: [0.22, 1, 0.36, 1],
      }}
      onDragStart={() => setIsCrumpling(true)}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        draggable && !disabled && "cursor-grab touch-none active:cursor-grabbing",
        isCrumpling ? "z-50" : "z-10",
        className,
      )}
      data-paper-color={paperColor}
    >
      <div
        style={{
          backgroundColor: paperColor,
          boxShadow: shadow ? `0 16px 32px rgba(20, 13, 18, ${shadowOpacity})` : undefined,
        }}
        className="relative h-full w-full overflow-hidden rounded-[inherit]"
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className={cn("pointer-events-none", imageFit === "contain" ? "object-contain p-2" : "object-cover object-top")}
          />
        ) : (
          fallback
        )}

        <div
          aria-hidden="true"
          style={{
            opacity: isCrumpling ? Math.min(0.85, creaseStrength + 0.45) : paperTexture * 0.45,
            background: `linear-gradient(${lightAngle}deg, rgba(255,255,255,0.45) 0%, transparent 32%, rgba(20,13,18,0.18) 50%, rgba(255,255,255,0.35) 68%, rgba(20,13,18,0.15) 100%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />
      </div>
    </motion.div>
  );
};
