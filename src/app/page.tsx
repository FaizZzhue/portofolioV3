import { GalaxyBackground } from "@/components/layout/GalaxyBackground";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { ContactSection } from "@/container/Contact/ContactSection";
import { ExperienceSection } from "@/container/Experience/ExperienceSection";
import { HeroExperience } from "@/container/Hero/HeroExperience";
import { ProjectsSection } from "@/container/Projects/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <GalaxyBackground />
      <Navbar />
      <main className="relative">
        <HeroExperience />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}
