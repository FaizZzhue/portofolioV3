import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { PROJECTS } from "@/constants/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-border bg-surface/60 py-20 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl space-y-12 px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">
            Projects
          </p>
          <h2
            id="projects-heading"
            className="text-3xl font-bold tracking-tight text-text"
          >
            Karya & Proyek Pilihan
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col justify-between hover:border-primary/40"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between text-xs font-medium text-text-muted">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-xl font-bold text-text">{project.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {project.summary}
                </p>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {(project.repoUrl || project.liveUrl) && (
                  <div className="flex items-center gap-4 border-t border-border pt-4 text-sm font-semibold">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary-dark transition-colors hover:text-primary"
                      >
                        Source Code
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-text transition-colors hover:text-primary-dark"
                      >
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <SectionWatermark />
    </section>
  );
}
