"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FOLDER_CLOSED_OFFSETS, FOLDER_COMPACT_SPREAD_OFFSETS, FOLDER_SPREAD_OFFSETS } from "@/constants/ui";
import { useIsTouchOrCompact } from "@/hooks/useIsTouchOrCompact";
import { cn } from "@/lib/utils";
import "@/components/ui/Folder.css";

export interface FolderItem {
  id: string;
  label: string;
  image?: string;
  preview?: ReactNode;
  href: string;
  download?: boolean;
  external?: boolean;
  onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export interface FolderProps {
  items: readonly FolderItem[];
  label?: string;
  width?: number;
  height?: number;
  defaultOpen?: boolean;
  mode?: "flap" | "slide";
  variant?: "solid" | "glass";
  frost?: number;
  layout?: "spread" | "stack";
  openOn?: "click" | "hover";
  size?: number;
  color?: string;
  paperColor?: string;
  peek?: boolean;
  intro?: boolean;
  draggable?: boolean;
  zoomOnClick?: boolean;
  dropTargetRef?: RefObject<HTMLDivElement | null>;
  isDropHover?: boolean;
  justReceivedDrop?: boolean;
  className?: string;
}

export const Folder = ({ items, label = "Links", width = 175, height = 130, defaultOpen = false, mode = "flap", variant = "solid", frost = 0.25, layout = "spread", openOn = "hover", size = 1, color = "#ec4899", paperColor = "#ffffff", peek = true, intro = true, draggable = true, zoomOnClick = true, dropTargetRef, isDropHover = false, justReceivedDrop = false, className }: FolderProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { isCompact, isCoarsePointer } = useIsTouchOrCompact(640);
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isHovered, setIsHovered] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    if (openOn !== "hover") return;
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
      setIsOpen(false);
    }, 160);
  };

  useEffect(() => () => cancelCloseTimer(), []);

  const backColor = "var(--folder-bg)";
  const flapBg = variant === "glass" ? "var(--folder-front-glass)" : color;

  const handleToggle = () => {
    cancelCloseTimer();
    setIsOpen((prev) => !prev);
  };

  return (
    <motion.div
      ref={dropTargetRef}
      initial={intro && !prefersReducedMotion ? { opacity: 0, y: 16, scale: 0.96 } : false}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={(event) => {
        if (event.pointerType === "touch") return;
        cancelCloseTimer();
        setIsHovered(true);
        if (openOn === "hover") setIsOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "touch") return;
        if (openOn === "hover") {
          scheduleClose();
        } else {
          setIsHovered(false);
        }
      }}
      className={cn("rb-folder-stage overflow-visible", className)}
    >
      <motion.div
        animate={
          justReceivedDrop
            ? { scale: [size * 1.08, size * 0.94, size * 1.04, size] }
            : isDropHover
              ? { scale: size * 1.07 }
              : { scale: size }
        }
        transition={{ type: "spring", stiffness: 280, damping: 18 }}
        style={{ transformOrigin: "bottom center" }}
      >
        <div
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          aria-label={`${label} folder — ${isOpen ? "open" : "closed"}`}
          onClick={handleToggle}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              handleToggle();
            }
          }}
          style={{ backgroundColor: backColor, width: `${width}px`, height: `${height}px` }}
          className={cn(
            "rb-folder-body transition-shadow duration-300",
            isDropHover
              ? "shadow-[0_0_40px_rgba(236,72,153,0.65)] ring-2 ring-primary-light"
              : "shadow-[0_18px_38px_rgba(190,24,93,0.22)] dark:shadow-[0_18px_42px_rgba(236,72,153,0.26)]",
          )}
        >
          <span style={{ backgroundColor: backColor }} className="rb-folder-tab" aria-hidden="true" />

          {items.slice(0, 3).map((folderItem, idx) => {
            const spreadPalette = isCompact ? FOLDER_COMPACT_SPREAD_OFFSETS : FOLDER_SPREAD_OFFSETS;
            const spread = layout === "spread" ? spreadPalette[idx] : FOLDER_CLOSED_OFFSETS[idx];
            const rest = FOLDER_CLOSED_OFFSETS[idx];
            const peekY = peek && isHovered && !isOpen ? -8 : rest.y;
            const isZoomed = zoomOnClick && activeId === folderItem.id;

            return (
              <motion.a
                key={folderItem.id}
                href={folderItem.href}
                download={folderItem.download || undefined}
                target={folderItem.external ? "_blank" : undefined}
                rel={folderItem.external ? "noopener noreferrer" : undefined}
                aria-label={folderItem.label}
                onPointerEnter={cancelCloseTimer}
                onDragStart={() => {
                  isDraggingRef.current = true;
                }}
                onDragEnd={() => {
                  window.setTimeout(() => {
                    isDraggingRef.current = false;
                  }, 80);
                }}
                onClick={(event) => {
                  event.stopPropagation();
                  if (isDraggingRef.current) {
                    event.preventDefault();
                    return;
                  }
                  if (!isOpen) {
                    event.preventDefault();
                    setIsOpen(true);
                    return;
                  }
                  if (zoomOnClick) {
                    setActiveId(folderItem.id);
                    window.setTimeout(() => setActiveId(null), 320);
                  }
                  if (folderItem.onSelect) {
                    folderItem.onSelect(event);
                  }
                }}
                drag={draggable && isOpen && !isCoarsePointer}
                dragSnapToOrigin
                dragElastic={0.22}
                animate={
                  isOpen
                    ? { x: spread.x, y: spread.y, rotate: spread.rotate, scale: isZoomed ? 1.14 : 1, opacity: 1 }
                    : { x: rest.x, y: peekY, rotate: rest.rotate, scale: 0.84, opacity: peek && isHovered ? 0.92 : 0 }
                }
                whileHover={isOpen ? { y: spread.y - 10, scale: 1.07 } : undefined}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                style={{
                  backgroundColor: paperColor,
                  zIndex: isOpen ? 35 + idx : 10 + idx,
                }}
                className={cn(
                  "rb-folder-paper border border-primary/25 shadow-[0_10px_22px_rgba(26,26,46,0.14)] dark:border-primary/35 dark:shadow-[0_12px_26px_rgba(0,0,0,0.45)]",
                  isOpen ? "pointer-events-auto cursor-pointer" : "pointer-events-none",
                )}
              >
                {folderItem.image ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={folderItem.image}
                      alt={`${folderItem.label} preview`}
                      fill
                      sizes="160px"
                      className="object-cover object-top"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-black/70 px-1.5 py-0.5 text-[7px] font-bold tracking-wider text-white uppercase">
                      {folderItem.label}
                    </span>
                  </div>
                ) : (
                  folderItem.preview
                )}
              </motion.a>
            );
          })}

          <motion.div
            animate={
              isOpen
                ? mode === "flap"
                  ? { rotateX: -34, y: 4 }
                  : { y: 12, opacity: 0.92 }
                : isDropHover
                  ? { rotateX: -28, y: 3 }
                  : peek && isHovered
                    ? { rotateX: -22, y: 1 }
                    : { rotateX: -16, y: 0 }
            }
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            style={{
              backgroundColor: flapBg,
              backdropFilter: variant === "glass" ? `blur(${Math.round(frost * 24)}px)` : undefined,
            }}
            className="rb-folder-flap border border-white/20 text-white shadow-inner"
          >
            <span className="text-sm font-extrabold tracking-tight sm:text-[15px]">{label}</span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest opacity-90">
              {isDropHover ? "Drop here" : isOpen ? "Click paper" : `${items.length} links`}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};
