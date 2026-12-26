"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ElectricBorder } from "@/components/ui/ElectricBorder";
import { ExtendedTechIcon } from "@/components/ui/ExtendedTechIcon";
import { PROJECT_MOBILE_SCATTER_PRESETS } from "@/constants/projects";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectMobileCardProps {
  project: ProjectItem;
  index: number;
  isDark: boolean;
  onOpenDetail: (project: ProjectItem) => void;
}

export const ProjectMobileCard = ({ project, index, isDark, onOpenDetail }: ProjectMobileCardProps) => {
  const [imgFailed, setImgFailed] = useState(false);
  const scatter = PROJECT_MOBILE_SCATTER_PRESETS[index % PROJECT_MOBILE_SCATTER_PRESETS.length];

  return (
    <div
      style={{ transform: `translateX(${scatter.shiftX}px) rotate(${scatter.rotate}deg)` }}
      className="w-[88%] max-w-[324px] py-1 transition-transform duration-200 hover:rotate-0"
    >
      <ElectricBorder
        color={isDark ? "#f472b6" : "#ec4899"}
        speed={0.9}
        chaos={0.32}
        thickness={1.6}
        borderRadius={24}
        intensity={0.75}
      >
        <article
          style={{ background: project.fallbackGradient }}
          className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] p-5 text-white shadow-lg"
        >
          {project.thumbnail && !imgFailed && (
            <Image
              src={project.thumbnail}
              alt={`${project.title} home screenshot`}
              fill
              unoptimized
              sizes="332px"
              onError={() => setImgFailed(true)}
              className="pointer-events-none object-cover object-top"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/32 to-transparent"
          />

          <div className="relative z-10 flex flex-col">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-pink-300">
              <span>{project.category}</span>
              <span className="font-mono text-white/75">{project.year}</span>
            </div>
            <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-white">{project.title}</h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">{project.tagline}</p>

            <div className="mt-4 space-y-3.5 border-t border-white/20 pt-3.5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/35 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
                  >
                    <span className="h-3.5 w-3.5 shrink-0">
                      <ExtendedTechIcon name={tech} />
                    </span>
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenDetail(project)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-primary-dark"
              >
                <span>View Detail</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </ElectricBorder>
    </div>
  );
};
