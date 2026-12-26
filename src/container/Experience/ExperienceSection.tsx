import { DecryptedText } from "@/components/ui/DecryptedText";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { ExperienceArchive } from "@/container/Experience/ExperienceArchive";

export const ExperienceSection = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="relative z-20 flex min-h-screen min-h-[100dvh] w-full flex-col justify-center overflow-x-clip border-t border-border bg-transparent px-4 pt-24 pb-28 sm:px-6 md:py-28 lg:px-20"
  >
    <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-10">
      <div className="space-y-2 text-center">
        <DecryptedText
          id="experience-heading"
          text="Work & Organizations"
          as="h2"
          className="text-3xl font-extrabold tracking-tight text-text sm:text-4xl"
        />
      </div>

      <ExperienceArchive />
    </div>

    <SectionSocialLinks />
    <SectionWatermark />
  </section>
);
