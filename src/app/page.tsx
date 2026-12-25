import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { ContactSection } from "@/container/Contact/ContactSection";
import { ExperienceSection } from "@/container/Experience/ExperienceSection";
import { HeroExperience } from "@/container/Hero/HeroExperience";
import { ProjectsSection } from "@/container/Projects/ProjectsSection";
import { SkillsSection } from "@/container/Skills/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroExperience />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
