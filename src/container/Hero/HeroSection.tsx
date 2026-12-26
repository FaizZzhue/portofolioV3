"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { SMOOTH_EASE } from "@/constants/motion";
import { HeroAmbientGlow } from "@/container/Hero/HeroAmbientGlow";
import { HeroPortraitStage } from "@/container/Hero/HeroPortraitStage";
import { HeroTechOrbit } from "@/container/Hero/HeroTechOrbit";
import { useHeroScrollMotion } from "@/hooks/useHeroScrollMotion";

interface HeroSectionProps {
  revealed: boolean;
}

export const HeroSection = ({ revealed }: HeroSectionProps) => {
  const heroRef = useRef<HTMLElement>(null);
  const { reducedMotion, visualOpacity, visualMotion, nameMotion, strokeMotion } =
    useHeroScrollMotion(heroRef);

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative z-30 flex min-h-[100svh] w-full snap-start items-end justify-center overflow-hidden bg-background pt-12 lg:overflow-x-clip lg:overflow-y-visible"
    >
      <motion.div
        initial={reducedMotion ? { scale: 1, opacity: 1 } : { scale: 1.14, opacity: 0.15 }}
        animate={revealed || reducedMotion ? { scale: 1, opacity: 1 } : { scale: 1.14, opacity: 0.15 }}
        transition={{ duration: 0.9, ease: SMOOTH_EASE }}
        className="relative flex min-h-[calc(100svh-3rem)] w-full items-end justify-center will-change-transform"
      >
        <HeroAmbientGlow opacity={visualOpacity} reducedMotion={reducedMotion} />

        <HeroTechOrbit constraintsRef={heroRef} revealed={revealed} visualMotion={visualMotion} />

        <HeroPortraitStage
          visualMotion={visualMotion}
          nameMotion={nameMotion}
          strokeMotion={strokeMotion}
        />
      </motion.div>
    </section>
  );
};
