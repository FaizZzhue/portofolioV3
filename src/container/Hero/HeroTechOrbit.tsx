"use client";

import type { RefObject } from "react";
import type { MotionStyle } from "framer-motion";
import { HERO_TECH_ITEMS } from "@/constants/hero-tech";
import { DraggableTechTile } from "@/container/Hero/DraggableTechTile";

interface HeroTechOrbitProps {
  constraintsRef: RefObject<HTMLElement | null>;
  revealed: boolean;
  visualMotion?: MotionStyle;
}

export const HeroTechOrbit = ({ constraintsRef, revealed, visualMotion }: HeroTechOrbitProps) => (
  <>
    {HERO_TECH_ITEMS.map((tech, tileIndex) => (
      <DraggableTechTile
        key={tech.id}
        tech={tech}
        tileIndex={tileIndex}
        revealed={revealed}
        constraintsRef={constraintsRef}
        visualMotion={visualMotion}
      />
    ))}
  </>
);
