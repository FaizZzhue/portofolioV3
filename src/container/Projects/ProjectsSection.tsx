"use client";

import { useCallback, useRef, useState } from "react";
import { LayoutGroup } from "framer-motion";
import { LiquidTransitionOverlay } from "@/components/ui/LiquidTransitionOverlay";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { TechText } from "@/components/ui/TechText";
import { PROJECT_CANVAS_TECHS, PROJECTS } from "@/constants/projects";
import { ProjectDetailModal } from "@/container/Projects/ProjectDetailModal";
import { ProjectFloatingCard } from "@/container/Projects/ProjectFloatingCard";
import { ProjectMobileCard } from "@/container/Projects/ProjectMobileCard";
import { ProjectTechMagnet } from "@/container/Projects/ProjectTechMagnet";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface LiquidWipeState {
  active: boolean;
  direction: "forward" | "reverse";
  nextProject: ProjectItem | null;
}

export function ProjectsSection() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const topZRef = useRef(25);
  const { safeIsDark } = useHydratedTheme();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [zIndexMap, setZIndexMap] = useState<Record<string, number>>({});
  const [wipeState, setWipeState] = useState<LiquidWipeState>({ active: false, direction: "forward", nextProject: null });

  const activeProject = PROJECTS.find((p) => p.id === selectedId) ?? null;
  const activeStackSet = new Set(activeProject?.stack ?? []);

  const handleBringToFront = useCallback((key: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZIndexMap((prev) => ({ ...prev, [key]: nextZ }));
  }, []);

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const triggerOpenDetail = useCallback((project: ProjectItem) => {
    setWipeState({ active: true, direction: "forward", nextProject: project });
  }, []);

  const triggerCloseDetail = useCallback(() => {
    setWipeState({ active: true, direction: "reverse", nextProject: null });
  }, []);

  const handleWipeCovered = useCallback(() => {
    setDetailProject(wipeState.nextProject);
  }, [wipeState.nextProject]);

  const handleWipeFinished = useCallback(() => {
    setWipeState((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      onClick={() => setSelectedId(null)}
      className={cn(
        "relative flex min-h-screen min-h-[100dvh] w-full flex-col justify-center overflow-hidden border-t border-border pt-24 pb-28 transition-colors sm:pb-28 lg:justify-between lg:pt-20 lg:pb-12",
        safeIsDark
          ? "bg-[radial-gradient(circle_at_25%_20%,rgba(131,24,67,0.28),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(190,24,93,0.22),transparent_45%)]"
          : "bg-[radial-gradient(circle_at_22%_18%,rgba(244,114,182,0.16),transparent_45%),radial-gradient(circle_at_82%_78%,rgba(251,207,232,0.34),transparent_48%)]",
      )}
    >
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 text-center">
        <TechText
          id="projects-heading"
          text="Interactive Project Canvas"
          as="h2"
          outlineStyle="dashed"
          draggable
          clickKick
          intro="assemble"
          sweep
          className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl"
        />
      </div>

      <LayoutGroup id="projects-magnetic-canvas">
        <div ref={canvasRef} className="relative mx-auto hidden min-h-[860px] w-full max-w-[1440px] lg:block lg:h-[112vh]">
          {PROJECT_CANVAS_TECHS.map((tech, idx) => {
            if (activeProject && activeStackSet.has(tech.name)) return null;
            return (
              <ProjectTechMagnet
                key={tech.name}
                tech={tech}
                index={idx}
                dimmed={Boolean(activeProject)}
                zIndex={zIndexMap[`tech-${tech.name}`] ?? 15}
                constraintsRef={canvasRef}
                onBringToFront={handleBringToFront}
              />
            );
          })}

          {PROJECTS.map((project, idx) => (
            <ProjectFloatingCard
              key={project.id}
              project={project}
              index={idx}
              isActive={selectedId === project.id}
              hasSelection={Boolean(activeProject)}
              isDark={safeIsDark}
              zIndex={zIndexMap[`card-${project.id}`] ?? 20 + idx}
              constraintsRef={canvasRef}
              onBringToFront={handleBringToFront}
              onSelect={handleSelect}
              onOpenDetail={triggerOpenDetail}
            />
          ))}
        </div>
      </LayoutGroup>

      <div onClick={(event) => event.stopPropagation()} className="relative z-20 mt-8 w-full px-5 lg:hidden">
        <div className="mx-auto flex max-w-md flex-col items-center gap-5 pb-4">
          {PROJECTS.map((project, idx) => (
            <ProjectMobileCard
              key={project.id}
              project={project}
              index={idx}
              isDark={safeIsDark}
              onOpenDetail={triggerOpenDetail}
            />
          ))}
        </div>
      </div>

      <SectionSocialLinks />
      <SectionWatermark />

      <ProjectDetailModal project={detailProject} onClose={triggerCloseDetail} />

      <LiquidTransitionOverlay
        active={wipeState.active}
        isDark={safeIsDark}
        direction={wipeState.direction}
        onCovered={handleWipeCovered}
        onFinished={handleWipeFinished}
      />
    </section>
  );
}
