"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { ProjectDetailFloatingTechs } from "@/container/Projects/ProjectDetailFloatingTechs";
import { ProjectLaptopMockup } from "@/container/Projects/ProjectLaptopMockup";
import { ProjectPhoneMockup } from "@/container/Projects/ProjectPhoneMockup";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

const FLOATING_SLIDE_ANCHORS = [
  { position: "top-2 left-0 text-left", dx: 6, dy: 9 },
  { position: "top-2 right-0 text-right", dx: -6, dy: 8 },
  { position: "bottom-2 left-0 text-left", dx: 5, dy: -9 },
  { position: "bottom-2 right-0 text-right", dx: -5, dy: -8 },
] as const;

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { mounted } = useHydratedTheme();

  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.24, ease: SMOOTH_EASE }}
          className="fixed inset-0 z-[70] overflow-x-hidden overflow-y-auto bg-[#fff8fb] bg-gradient-to-br from-white via-[#fff5f9] to-[#fce7f3] dark:bg-[#09090b] dark:from-[#09090b] dark:via-[#12070d] dark:to-[#1f0b16]"
        >
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-4 py-8 sm:px-10 md:py-10">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-primary-dark dark:text-primary">
                  {project.category} · {project.year}
                </p>
                <h3 id="project-detail-title" className="text-3xl font-extrabold tracking-tight text-text sm:text-5xl">
                  {project.title}
                </h3>
                <p className="max-w-2xl text-sm font-medium text-text-muted sm:text-base">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="sticky top-6 z-30 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-text shadow-md transition-colors hover:border-primary hover:bg-primary-dark hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex w-full flex-col items-center justify-center py-6 lg:min-h-[560px] lg:px-6 xl:px-10">
              <div className="relative z-20 flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-end lg:gap-12">
                <ProjectLaptopMockup key={`laptop-${project.id}`} project={project} />
                <ProjectPhoneMockup key={`phone-${project.id}`} project={project} />
              </div>

              {project.slides.slice(0, 4).map((slide, idx) => {
                const anchor = FLOATING_SLIDE_ANCHORS[idx] ?? FLOATING_SLIDE_ANCHORS[0];
                return (
                  <motion.div
                    key={slide.title}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 1,
                            x: [0, anchor.dx, -anchor.dx * 0.5, 0],
                            y: [0, anchor.dy, -anchor.dy * 0.6, 0],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.2 }
                        : {
                            opacity: { duration: 0.45, delay: 0.12 + idx * 0.08, ease: SMOOTH_EASE },
                            x: { duration: 7.2 + idx * 1.1, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: idx * 0.4 },
                            y: { duration: 6.4 + idx * 0.9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: idx * 0.3 },
                          }
                    }
                    className={cn(
                      "pointer-events-none absolute z-10 hidden max-w-[210px] space-y-1.5 lg:block xl:max-w-[235px]",
                      anchor.position,
                    )}
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary-dark dark:text-primary">
                      {slide.title}
                    </p>
                    <p className="text-xs leading-relaxed font-medium text-text/80 xl:text-sm dark:text-zinc-300">
                      {slide.subtitle}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-6 lg:hidden">
              {project.slides.map((slide, idx) => (
                <motion.div
                  key={slide.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: SMOOTH_EASE }}
                  className="space-y-1"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary-dark dark:text-primary">
                    {slide.title}
                  </p>
                  <p className="text-sm leading-relaxed text-text/85 dark:text-zinc-300">{slide.subtitle}</p>
                </motion.div>
              ))}
            </div>

            <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 pb-10">
              <p className="text-base leading-relaxed font-medium text-text/90 sm:text-lg dark:text-zinc-200">
                {project.summary}
              </p>

              <ul className="space-y-2.5 text-sm text-text-muted sm:text-base">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ProjectDetailFloatingTechs stack={project.stack} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
