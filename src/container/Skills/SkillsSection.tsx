import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { SKILL_GROUPS } from "@/constants/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-t border-border bg-background py-20 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl space-y-12 px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="text-3xl font-bold tracking-tight text-text"
          >
            Teknologi & Keahlian Utama
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <Card key={group.category} className="hover:border-primary/40">
              <CardHeader>
                <h3 className="text-lg font-bold text-text">{group.category}</h3>
                <p className="text-sm text-text-muted">{group.summary}</p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <SectionWatermark />
    </section>
  );
}
