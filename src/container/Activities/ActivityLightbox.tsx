"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import type { ActivityItem } from "@/types/portfolio";

interface ActivityLightboxProps {
  items: readonly ActivityItem[];
  selectedIndex: number | null;
  onSelectIndex: (nextIndex: number | null) => void;
}

export const ActivityLightbox = ({ items, selectedIndex, onSelectIndex }: ActivityLightboxProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { mounted } = useHydratedTheme();
  const [failedId, setFailedId] = useState<string | null>(null);

  const activeItem = selectedIndex !== null ? items[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onSelectIndex(null);
      if (event.key === "ArrowRight") onSelectIndex((selectedIndex + 1) % items.length);
      if (event.key === "ArrowLeft") onSelectIndex((selectedIndex - 1 + items.length) % items.length);
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedIndex, items.length, onSelectIndex]);

  if (!mounted) return null;

  const step = (delta: number) => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex + delta + items.length) % items.length);
  };

  return createPortal(
    <AnimatePresence>
      {activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectIndex(null)}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: SMOOTH_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-pink-400/25 bg-[#120810] text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => onSelectIndex(null)}
              aria-label="Close activity preview"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:border-pink-400 hover:bg-primary-dark"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              style={{ background: activeItem.gradient }}
              className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden"
            >
              {activeItem.image && failedId !== activeItem.id ? (
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 95vw, 768px"
                  onError={() => setFailedId(activeItem.id)}
                  className="object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 px-6 text-center">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-pink-300">
                    {activeItem.organizer}
                  </span>
                  <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {activeItem.title}
                  </p>
                  <span className="mt-1 rounded-full border border-white/20 bg-black/30 px-3 py-1 font-mono text-[11px] text-pink-100">
                    Photo Documentation · {activeItem.year}
                  </span>
                </div>
              )}

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous activity"
                    className="absolute top-1/2 left-3 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-pink-400 hover:bg-primary-dark"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next activity"
                    className="absolute top-1/2 right-3 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-pink-400 hover:bg-primary-dark"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="space-y-2.5 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-pink-300">
                <span>
                  {activeItem.role} · {activeItem.organizer}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-pink-100/80">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeItem.year}
                </span>
              </div>
              <h3 id="activity-lightbox-title" className="text-2xl font-extrabold tracking-tight text-white">
                {activeItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-pink-100/80">{activeItem.summary}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
