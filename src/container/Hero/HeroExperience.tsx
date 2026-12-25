"use client";

import { AboutSection } from "@/container/About/AboutSection";
import { HeroSection } from "@/container/Hero/HeroSection";
import { IntroOverlay } from "@/container/Intro/IntroOverlay";
import { useIntroPhase } from "@/hooks/useIntroPhase";

export function HeroExperience() {
  const { phase, heroRevealed } = useIntroPhase();

  return (
    <>
      <IntroOverlay phase={phase} />
      <HeroSection revealed={heroRevealed} />
      <AboutSection />
    </>
  );
}
