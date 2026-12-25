import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { ExperienceArchive } from "@/container/Experience/ExperienceArchive";

export const ExperienceSection = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="relative z-20 overflow-x-clip border-t border-border bg-background px-6 py-24 md:py-28 lg:px-20"
  >
    <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-10">
      <div className="space-y-2 text-center">
        <h2 id="experience-heading" className="text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
          Work & Organizations
        </h2>
      </div>

      <ExperienceArchive />
    </div>

    <SectionWatermark />
  </section>
);
