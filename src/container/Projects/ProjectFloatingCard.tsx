"use client";

import Image from "next/image";
import { useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { ElectricBorder } from "@/components/ui/ElectricBorder";
import { ExtendedTechIcon } from "@/components/ui/ExtendedTechIcon";
import { MAGNET_SPRING, SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectFloatingCardProps {
  project: ProjectItem;
  index: number;
  isActive: boolean;
  hasSelection: boolean;
  isDark: boolean;
  zIndex: number;
  constraintsRef: RefObject<HTMLDivElement | null>;
  onBringToFront: (key: string) => void;
  onSelect: (id: string) => void;
  onOpenDetail: (project: ProjectItem) => void;
}

export const ProjectFloatingCard = ({ project, index, isActive, hasSelection, isDark, zIndex, constraintsRef, onBringToFront, onSelect, onOpenDetail }: ProjectFloatingCardProps) => {
  const prefersReducedMotion = useReducedMotion();
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const dx = 10 + (index % 3) * 5;
  const dy = 12 + ((index + 1) % 3) * 5;
  const rotRange = 1.6 + (index % 3) * 0.6;
  const driftDuration = 6.8 + (index % 4) * 1.4;
  const shouldDrift = !prefersReducedMotion && !isActive && !hasSelection && !isDragging && !isHovered;
  const isEnergized = isActive || isHovered || isDragging;
  const borderColor = isDark ? (isEnergized ? "#fb7185" : "#f472b6") : isEnergized ? "#db2777" : "#ec4899";

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        isDraggingRef.current = true;
        setIsDragging(true);
        onBringToFront(`card-${project.id}`);
      }}
      onDragEnd={() => {
        setIsDragging(false);
        window.setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={(event) => {
        event.stopPropagation();
        if (isDraggingRef.current) return;
        onBringToFront(`card-${project.id}`);
        onSelect(project.id);
      }}
      style={{ left: `${project.canvasPos.xPct}%`, top: `${project.canvasPos.yPct}%`, zIndex: isActive ? Math.max(zIndex, 40) : zIndex }}
      className="pointer-events-auto absolute w-[252px] cursor-grab select-none active:cursor-grabbing xl:w-[276px]"
    >
      <motion.div
        animate={
          isActive
            ? { opacity: 1, scale: 1.04, x: 0, y: 0, rotate: 0 }
            : hasSelection
              ? { opacity: 0.35, scale: 0.94, x: 0, y: 0, rotate: project.canvasPos.rotate }
              : shouldDrift
                ? {
                    opacity: 1,
                    scale: 1,
                    x: [0, dx, -dx / 2, 0],
                    y: [0, -dy, dy, 0],
                    rotate: [project.canvasPos.rotate - rotRange, project.canvasPos.rotate + rotRange, project.canvasPos.rotate - rotRange],
                  }
                : { opacity: 1, scale: isDragging ? 1.05 : isHovered ? 1.03 : 1, x: 0, y: 0, rotate: project.canvasPos.rotate }
        }
        transition={
          shouldDrift
            ? {
                opacity: { duration: 0.3, ease: SMOOTH_EASE },
                scale: { duration: 0.3, ease: SMOOTH_EASE },
                x: { duration: driftDuration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: index * 0.35 },
                y: { duration: driftDuration * 0.9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: index * 0.25 },
                rotate: { duration: driftDuration * 1.15, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: index * 0.2 },
              }
            : { duration: 0.3, ease: SMOOTH_EASE }
        }
      >
        <ElectricBorder
          color={borderColor}
          speed={isEnergized ? 1.15 : 0.8}
          chaos={isEnergized ? 0.44 : 0.28}
          thickness={isEnergized ? 2.1 : 1.5}
          borderRadius={24}
          intensity={isEnergized ? 1 : 0.55}
        >
          <article
            style={{ background: project.fallbackGradient }}
            className={cn(
              "group relative flex min-h-[192px] flex-col justify-end overflow-hidden rounded-[24px] p-5 text-white shadow-[0_18px_42px_rgba(190,24,93,0.18)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.55)]",
              isActive && "min-h-[252px]",
            )}
          >
            {project.thumbnail && !imgFailed && (
              <Image
                src={project.thumbnail}
                alt={`${project.title} home screenshot`}
                fill
                unoptimized
                sizes="320px"
                onError={() => setImgFailed(true)}
                className="pointer-events-none object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/28 to-transparent"
            />

            <div className="relative z-10 flex flex-col">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-pink-300">
                <span>{project.category}</span>
                <span className="font-mono text-white/75">{project.year}</span>
              </div>

              <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-white drop-shadow-xs">{project.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">{project.tagline}</p>

              {isActive && (
                <div className="mt-4 space-y-3 border-t border-white/20 pt-3.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.stack.map((tech) => (
                      <motion.div
                        key={tech}
                        layoutId={prefersReducedMotion ? undefined : `project-tech-${tech}`}
                        transition={MAGNET_SPRING}
                        title={tech}
                        className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/35 bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md"
                      >
                        <span className="h-3.5 w-3.5 shrink-0">
                          <ExtendedTechIcon name={tech} />
                        </span>
                        <span>{tech}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-pink-300/45 bg-black/45 px-3 py-2 text-[11px] font-bold tracking-wide text-white backdrop-blur-md transition-colors hover:border-pink-300 hover:bg-black/70"
                      >
                        <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>View GitHub</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-2 text-[11px] font-semibold text-white/70 backdrop-blur-md">
                        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Private</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenDetail(project);
                      }}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-[11px] font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-primary-dark"
                    >
                      <span>View Detail</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </article>
        </ElectricBorder>
      </motion.div>
    </motion.div>
  );
};
