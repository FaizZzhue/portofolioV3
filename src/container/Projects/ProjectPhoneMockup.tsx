"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { useDragRotate3D } from "@/hooks/useDragRotate3D";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectPhoneMockupProps {
  project: ProjectItem;
}

export const ProjectPhoneMockup = ({ project }: ProjectPhoneMockupProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const targetHref = project.repoUrl ?? project.liveUrl;
  const isGithubLink = Boolean(project.repoUrl);

  const openTarget = () => {
    if (targetHref) window.open(targetHref, "_blank", "noopener,noreferrer");
  };

  const { rotation, isDragging, handlers } = useDragRotate3D({
    initialX: 3,
    initialY: 8,
    onClick: openTarget,
  });

  return (
    <div className="flex shrink-0 flex-col items-center gap-3 [perspective:1400px]">
      <div
        role="button"
        tabIndex={0}
        aria-label={targetHref ? `Drag to rotate ${project.title} phone 360° or click to open ${isGithubLink ? "GitHub repository" : "live website"}` : `Drag to rotate ${project.title} phone 360°`}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openTarget();
          }
        }}
        {...handlers}
        className={cn(
          "group relative w-[184px] shrink-0 touch-none select-none sm:w-[200px]",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <motion.div
          animate={
            prefersReducedMotion || isDragging
              ? { y: 0 }
              : { y: [0, 7, 0] }
          }
          transition={
            prefersReducedMotion || isDragging
              ? { duration: 0.2 }
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
          }
        >
          <motion.div
            animate={{ rotateX: rotation.x, rotateY: rotation.y }}
            transition={isDragging ? { duration: 0.04 } : { duration: 0.35, ease: SMOOTH_EASE }}
            className="relative w-full [transform-style:preserve-3d]"
          >
            <div className="relative rounded-[34px] border-[6px] border-zinc-800 bg-zinc-950 p-2 shadow-[0_24px_54px_rgba(0,0,0,0.42)] [backface-visibility:hidden] dark:border-zinc-700">
              <div className="mx-auto mb-2 h-3.5 w-16 rounded-full bg-zinc-900 ring-1 ring-white/10" aria-hidden="true" />
              <div
                style={{ background: project.fallbackGradient }}
                className="relative aspect-[9/17] w-full overflow-hidden rounded-[22px]"
              >
                {project.thumbnail && !imgFailed && (
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} mobile preview`}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="200px"
                    onError={() => setImgFailed(true)}
                    className="pointer-events-none object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10"
                />
                {targetHref && (
                  <span className="pointer-events-none absolute inset-x-2 bottom-2.5 inline-flex items-center justify-center gap-1 rounded-full bg-zinc-950/85 px-2.5 py-1.5 text-[10px] font-bold tracking-wide text-white opacity-0 shadow-md backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    {isGithubLink && <Github className="h-3 w-3 shrink-0 text-pink-300" aria-hidden="true" />}
                    <span>{isGithubLink ? "Open GitHub Repo" : "Open Live"}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-pink-300" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-zinc-700" aria-hidden="true" />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col justify-between rounded-[34px] border-[6px] border-zinc-700 bg-gradient-to-br from-zinc-800 via-[#22121d] to-zinc-950 p-4 shadow-[0_24px_54px_rgba(0,0,0,0.42)] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(2px)]"
            >
              <div className="flex w-14 flex-col gap-2 rounded-2xl border border-white/10 bg-zinc-950/85 p-2 shadow-inner">
                <span className="h-5 w-5 rounded-full border border-zinc-600 bg-zinc-900 ring-2 ring-pink-400/20" />
                <span className="h-5 w-5 rounded-full border border-zinc-600 bg-zinc-900 ring-2 ring-pink-400/20" />
              </div>
              <div className="mb-10 flex flex-col items-center gap-1 opacity-75">
                <span className="h-5 w-5 rounded-full border border-pink-400/70 bg-pink-500/20" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-pink-200/80">
                  afaizyr
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
