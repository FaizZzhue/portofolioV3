"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { useDragRotate3D } from "@/hooks/useDragRotate3D";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectLaptopMockupProps {
  project: ProjectItem;
}

export const ProjectLaptopMockup = ({ project }: ProjectLaptopMockupProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const openLive = () => {
    if (project.liveUrl) window.open(project.liveUrl, "_blank", "noopener,noreferrer");
  };

  const { rotation, isDragging, handlers } = useDragRotate3D({
    initialX: 4,
    initialY: -4,
    onClick: openLive,
  });

  return (
    <div className="flex shrink-0 flex-col items-center gap-3 [perspective:1400px]">
      <div
        role="button"
        tabIndex={0}
        aria-label={project.liveUrl ? `Drag to rotate ${project.title} laptop 360° or click to open live website` : `Drag to rotate ${project.title} laptop 360°`}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLive();
          }
        }}
        {...handlers}
        className={cn(
          "group relative w-[min(82vw,380px)] shrink-0 touch-none select-none sm:w-[500px] lg:w-[560px]",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <motion.div
          animate={
            prefersReducedMotion || isDragging
              ? { y: 0 }
              : { y: [0, -6, 0] }
          }
          transition={
            prefersReducedMotion || isDragging
              ? { duration: 0.2 }
              : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <motion.div
            animate={{ rotateX: rotation.x, rotateY: rotation.y }}
            transition={isDragging ? { duration: 0.04 } : { duration: 0.35, ease: SMOOTH_EASE }}
            className="relative w-full [transform-style:preserve-3d]"
          >
            <div className="relative rounded-t-2xl border-[6px] border-zinc-800 bg-zinc-950 p-1.5 shadow-[0_28px_64px_rgba(0,0,0,0.42)] [backface-visibility:hidden] dark:border-zinc-700">
              <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-zinc-600" aria-hidden="true" />
              <div
                style={{ background: project.fallbackGradient }}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-lg"
              >
                {project.thumbnail && !imgFailed && (
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} desktop preview`}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(max-width: 768px) 92vw, 560px"
                    onError={() => setImgFailed(true)}
                    className="pointer-events-none object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/10"
                />
                {project.liveUrl && (
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/80 px-3 py-1.5 text-[11px] font-bold tracking-wide text-white opacity-0 shadow-md backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    <span>Open Live Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
                  </span>
                )}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bottom-3.5 flex items-center justify-center rounded-t-2xl border-[6px] border-zinc-700 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 shadow-[0_28px_64px_rgba(0,0,0,0.42)] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(2px)]"
            >
              <div className="flex flex-col items-center gap-1.5 opacity-75">
                <span className="h-7 w-7 rounded-full border-2 border-pink-400/70 bg-pink-500/20 shadow-[0_0_24px_rgba(236,72,153,0.45)]" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-pink-200/80">
                  afaizyr
                </span>
              </div>
            </div>

            <div className="relative mx-auto h-3.5 w-[106%] -translate-x-[3%] rounded-b-xl bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-500 shadow-[0_18px_36px_rgba(0,0,0,0.32)] dark:from-zinc-600 dark:via-zinc-700 dark:to-zinc-800">
              <div className="mx-auto h-1.5 w-20 rounded-b-md bg-zinc-500/70 dark:bg-zinc-900/70" aria-hidden="true" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
