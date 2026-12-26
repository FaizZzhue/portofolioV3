"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { TEAR_TICKET_CONFIG } from "@/constants/ui";
import { useTearTicket } from "@/hooks/useTearTicket";
import { cn } from "@/lib/utils";

export interface TearTicketProps {
  isDark?: boolean;
  onTear: () => void;
  className?: string;
}

export const TearTicket = ({ isDark = false, onTear, className }: TearTicketProps) => {
  const { prefersReducedMotion, progress, isDragging, tornOut, stubTransform, stubHandlers } =
    useTearTicket({ onTear });

  return (
    <div className={cn("mx-auto flex w-full max-w-[540px] select-none items-stretch", className)}>
      <motion.div
        animate={
          tornOut && !prefersReducedMotion
            ? { x: -8, rotate: -1, opacity: 0.9 }
            : { x: 0, rotate: 0, opacity: 1 }
        }
        transition={{ duration: 0.32, ease: SMOOTH_EASE }}
        className={cn(
          "relative flex min-w-0 flex-1 flex-col justify-between rounded-l-md border border-r-0 px-5 py-5 sm:px-7 sm:py-6",
          isDark
            ? "border-[#27272a] bg-[#111113] text-[#fafafa] shadow-[0_20px_48px_rgba(0,0,0,0.58)]"
            : "border-[#e4e4e7] bg-[#fafafa] text-[#0d0d0f] shadow-[0_18px_42px_rgba(13,13,15,0.12)]",
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-l-md">
          <Image
            src={TEAR_TICKET_CONFIG.bgSrc}
            alt=""
            fill
            sizes="(max-width: 640px) 80vw, 440px"
            className={cn("object-cover object-left", isDark && "brightness-90 contrast-115")}
          />
          <div
            className={cn(
              "absolute inset-0",
              isDark
                ? "bg-gradient-to-r from-[#111113]/95 via-[#111113]/82 to-[#111113]/25"
                : "bg-gradient-to-r from-[#fafafa]/85 via-[#fafafa]/45 to-transparent",
            )}
          />
        </div>

        <p className={cn("relative z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]", isDark ? "text-zinc-300" : "text-zinc-600")}>
          DIRECT MESSAGE
        </p>

        <h3 className="relative z-10 my-5 max-w-[14ch] text-2xl font-bold leading-[1.08] tracking-tight sm:my-6 sm:max-w-none sm:text-[1.75rem]">
          Start a conversation.
        </h3>

        <div className={cn("relative z-10 border-t pt-3 font-mono text-[11px] tracking-[0.06em]", isDark ? "border-white/15 text-zinc-300" : "border-zinc-900/12 text-zinc-700")}>
          afaizyr · Palembang, ID
        </div>

        <span aria-hidden="true" className={cn("pointer-events-none absolute -top-2 -right-2 z-20 h-4 w-4 rounded-full border-b", isDark ? "border-[#27272a] bg-[#0b060a]" : "border-[#e4e4e7] bg-[#fdf2f8]")} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -right-2 -bottom-2 z-20 h-4 w-4 rounded-full border-t", isDark ? "border-[#27272a] bg-[#0b060a]" : "border-[#e4e4e7] bg-[#fdf2f8]")} />
      </motion.div>

      <div
        aria-hidden="true"
        style={{ opacity: tornOut ? 0 : Math.max(0.2, 1 - progress * 0.85) }}
        className={cn("relative z-10 my-2.5 w-0 shrink-0 border-l border-dashed transition-opacity duration-150", isDark ? "border-[#f472b6]" : "border-[#ec4899]")}
      />

      <motion.div
        role="button"
        tabIndex={0}
        aria-label="Tear ticket to open contact form"
        {...stubHandlers}
        animate={stubTransform}
        transition={isDragging ? { duration: 0.03 } : { type: "spring", stiffness: 290, damping: 24 }}
        style={{ transformOrigin: "top left" }}
        className={cn(
          "group relative flex w-[96px] shrink-0 touch-none flex-col items-center justify-center rounded-r-md border border-l-0 px-3 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[112px]",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          isDark
            ? "border-[#27272a] bg-[#111113] text-[#f9a8d4] shadow-[0_20px_48px_rgba(0,0,0,0.58)]"
            : "border-[#e4e4e7] bg-[#141418] text-[#f9a8d4] shadow-[0_18px_42px_rgba(13,13,15,0.14)]",
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-r-md">
          <Image src={TEAR_TICKET_CONFIG.bgSrc} alt="" fill sizes="120px" className="object-cover object-right brightness-90 contrast-110" />
          <div className="absolute inset-0 bg-[#0d0d10]/55 transition-colors duration-200 group-hover:bg-[#0d0d10]/38" />
        </div>

        <span className="relative z-10 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f472b6] drop-shadow-xs group-hover:text-[#fbcfe8]">
          <span>{progress > 0.55 ? "OPEN" : "TEAR"}</span>
          <ArrowRight strokeWidth={1.6} className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </motion.div>
    </div>
  );
};
