"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { Expand } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";
import type { ActivityItem } from "@/types/portfolio";

interface ActivityPhotoCardProps {
  item: ActivityItem;
  index: number;
  isDark: boolean;
  rotateDeg: number;
  scrollYProgress?: MotionValue<number>;
  parallaxRange?: readonly [number, number];
  onSelect: () => void;
  className?: string;
}

export const ActivityPhotoCard = ({ item, index, isDark, rotateDeg, scrollYProgress, parallaxRange = [0, 0], onSelect, className }: ActivityPhotoCardProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const staticProgress = useMotionValue(0);
  const parallaxY = useTransform(
    scrollYProgress ?? staticProgress,
    [0, 1],
    prefersReducedMotion || !scrollYProgress ? [0, 0] : [parallaxRange[0], parallaxRange[1]],
  );

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={`Open ${item.title} (${item.year}) documentation`}
      style={{
        y: scrollYProgress && !prefersReducedMotion ? parallaxY : 0,
        background: item.gradient,
      }}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.94, rotate: rotateDeg }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: rotateDeg }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: 0, zIndex: 35 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.06, ease: SMOOTH_EASE }}
      className={cn(
        "group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border text-left shadow-lg transition-shadow duration-300 hover:z-30 hover:shadow-2xl focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        isDark ? "border-pink-400/25 shadow-black/50" : "border-primary/25 shadow-primary/15",
        className,
      )}
    >
      {item.image && !imgFailed ? (
        <Image
          src={item.image}
          alt={`${item.title} — ${item.organizer}`}
          fill
          unoptimized
          sizes="(max-width: 1024px) 46vw, 280px"
          onError={() => setImgFailed(true)}
          className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/20 bg-black/30 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-pink-200 backdrop-blur-xs">
              {item.year}
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 opacity-80 transition-transform duration-200 group-hover:scale-110 group-hover:opacity-100">
              <Expand className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
          <span className="self-end font-mono text-2xl font-black tracking-tighter text-white/15">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="h-8" aria-hidden="true" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent"
      />

      <div className="relative z-10 p-3.5 text-white sm:p-4">
        <p className="truncate font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-pink-300 sm:text-[10px]">
          {item.role} · {item.year}
        </p>
        <h3 className="mt-0.5 line-clamp-1 text-xs font-extrabold tracking-tight text-white sm:text-sm">
          {item.title}
        </h3>
      </div>
    </motion.button>
  );
};
