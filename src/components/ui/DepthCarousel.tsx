"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import { useDepthCarousel } from "@/hooks/useDepthCarousel";
import { getWrappedOffset } from "@/lib/carousel";
import { cn } from "@/lib/utils";
import type { CertificateItem } from "@/types/portfolio";

export interface DepthCarouselProps {
  items: readonly CertificateItem[];
  isDark?: boolean;
  className?: string;
}

export const DepthCarousel = ({ items, isDark = false, className }: DepthCarouselProps) => {
  const total = items.length;
  const { prefersReducedMotion, safeActive, goTo, handleDragEnd, pauseHandlers } =
    useDepthCarousel(total);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card/70 px-6 py-12 text-center text-sm text-text-muted">
        No certificates found in this category yet.
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Certificates depth carousel"
      {...pauseHandlers}
      className={cn(
        "relative flex h-[380px] w-full items-center justify-center overflow-hidden [perspective:1200px] sm:h-[410px]",
        className,
      )}
    >
      {items.map((cert, idx) => {
        const offset = getWrappedOffset(idx, safeActive, total);
        const absOffset = Math.abs(offset);
        const isCenter = offset === 0;
        const isVisible = absOffset <= 2;

        const translateX = offset * 175;
        const rotateY = offset * -18;
        const scale = isCenter ? 1 : Math.max(0.74, 1 - absOffset * 0.14);
        const opacity = !isVisible ? 0 : isCenter ? 1 : Math.max(0.32, 0.75 - (absOffset - 1) * 0.34);
        const zIndex = 30 - absOffset * 6;
        const showImg = Boolean(cert.image && !failedImages[cert.id]);

        return (
          <motion.article
            key={cert.id}
            drag={isCenter && total > 1 ? "x" : false}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={isCenter && total > 1 ? handleDragEnd : undefined}
            onClick={() => {
              if (!isCenter) {
                goTo(idx);
                return;
              }
              if (cert.credentialUrl) {
                window.open(cert.credentialUrl, "_blank", "noopener,noreferrer");
              }
            }}
            animate={
              prefersReducedMotion
                ? { opacity: isCenter ? 1 : 0, scale: isCenter ? 1 : 0.95, x: 0, rotateY: 0 }
                : { x: translateX, scale, rotateY, opacity }
            }
            transition={{ type: "spring", stiffness: 250, damping: 28 }}
            style={{ zIndex }}
            className={cn(
              "absolute w-[min(86vw,340px)] touch-pan-y select-none overflow-hidden rounded-3xl border transition-shadow duration-300 sm:w-[440px]",
              isCenter ? "cursor-grab active:cursor-grabbing" : "cursor-pointer",
              !isVisible && "pointer-events-none",
              isDark
                ? isCenter
                  ? "border-[rgba(236,72,153,0.28)] bg-[#141015] text-zinc-100 shadow-[0_12px_40px_-12px_rgba(236,72,153,0.22),0_10px_28px_rgba(0,0,0,0.52)]"
                  : "border-[rgba(236,72,153,0.14)] bg-[#141015] text-zinc-100 shadow-[0_10px_28px_rgba(0,0,0,0.36)]"
                : isCenter
                  ? "border-[rgba(236,72,153,0.28)] bg-white text-text shadow-[0_12px_40px_-12px_rgba(236,72,153,0.18),0_4px_16px_rgba(0,0,0,0.08)]"
                  : "border-zinc-200/90 bg-white text-text shadow-[0_8px_24px_rgba(13,13,15,0.07)]",
            )}
          >
            <div
              style={{ background: cert.gradient }}
              className="relative flex h-40 w-full flex-col justify-between overflow-hidden p-5 text-white sm:h-44"
            >
              {showImg && cert.image && (
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  unoptimized
                  sizes="440px"
                  onError={() => setFailedImages((prev) => ({ ...prev, [cert.id]: true }))}
                  className="pointer-events-none object-cover"
                />
              )}
              <div
                aria-hidden="true"
                style={{
                  background: isCenter
                    ? "radial-gradient(circle at 82% 20%, rgba(236,72,153,0.20), transparent 62%)"
                    : "radial-gradient(circle at 82% 20%, rgba(236,72,153,0.08), transparent 58%)",
                }}
                className="pointer-events-none absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-full border bg-black/40 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-xs",
                    isCenter ? "border-pink-300/25 text-pink-100" : "border-white/15 text-zinc-200",
                  )}
                >
                  {cert.category}
                </span>
                <span className="font-mono text-xs font-bold text-white/85">{cert.year}</span>
              </div>

              <div className="relative z-10 flex items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-black/40 backdrop-blur-xs",
                    isCenter ? "border-pink-300/25 text-pink-200" : "border-white/15 text-zinc-300",
                  )}
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-pink-50/90">
                  {cert.issuer}
                </p>
              </div>
            </div>

            <div className="space-y-3 p-5 sm:p-6">
              <h3 className="line-clamp-2 text-lg font-extrabold leading-snug tracking-tight sm:text-xl">
                {cert.title}
              </h3>
              <p className="line-clamp-3 text-xs leading-relaxed text-text-muted sm:text-sm">
                {cert.description}
              </p>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="font-mono text-[11px] font-semibold text-primary-dark dark:text-pink-300">
                  {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>

                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary-dark transition-colors hover:text-primary dark:text-pink-300 dark:hover:text-pink-200"
                  >
                    <span>View Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    Verified Record
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};
