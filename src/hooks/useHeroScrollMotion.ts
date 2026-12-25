"use client";

import type { RefObject } from "react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { HERO_SCROLL_SPRING } from "@/constants/motion";

export function useHeroScrollMotion(heroRef: RefObject<HTMLElement | null>) {
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, HERO_SCROLL_SPRING);

  // Portrait & tech logos stay inside Hero and fade completely before About enters
  const visualOpacity = useTransform(smoothScroll, [0.08, 0.58], [1, 0]);
  const visualY = useTransform(smoothScroll, [0, 0.65], [0, -48]);

  // Display name travels smoothly past Navbar and lands tightly above About's <Shuffle />
  const nameTravelY = useTransform(smoothScroll, [0, 1], ["0svh", "48svh"]);
  const nameScale = useTransform(smoothScroll, [0, 1], [1, 0.62]);
  const strokeOpacity = useTransform(smoothScroll, [0.15, 0.5], [1, 0]);

  return {
    reducedMotion,
    visualOpacity,
    visualMotion: reducedMotion ? undefined : { opacity: visualOpacity, y: visualY },
    nameMotion: reducedMotion ? undefined : { y: nameTravelY, scale: nameScale },
    strokeMotion: reducedMotion ? undefined : { y: nameTravelY, scale: nameScale, opacity: strokeOpacity },
  };
}
