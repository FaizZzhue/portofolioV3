"use client";

import { useEffect, useState, type RefObject } from "react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { HERO_SCROLL_SPRING } from "@/constants/motion";

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

export function useHeroScrollMotion(heroRef: RefObject<HTMLElement | null>) {
  const reducedMotion = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const syncViewport = () => setIsDesktop(media.matches);
    syncViewport();
    media.addEventListener("change", syncViewport);
    return () => media.removeEventListener("change", syncViewport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, HERO_SCROLL_SPRING);

  // Portrait & tech logos stay inside Hero and fade completely before About enters
  const visualOpacity = useTransform(smoothScroll, [0.08, 0.58], [1, 0]);
  const visualY = useTransform(smoothScroll, [0, 0.65], [0, -48]);

  // Desktop (>= lg): display name travels smoothly past Navbar and lands above About's <Shuffle />
  const desktopNameY = useTransform(smoothScroll, [0, 1], ["0svh", "48svh"]);
  const desktopNameScale = useTransform(smoothScroll, [0, 1], [1, 0.62]);

  // Mobile (< lg): glide gently up & fade inside Hero so it never overlaps About's <Shuffle />
  const mobileNameY = useTransform(smoothScroll, [0, 1], ["0svh", "-12svh"]);
  const mobileNameScale = useTransform(smoothScroll, [0, 1], [1, 0.94]);
  const mobileNameOpacity = useTransform(smoothScroll, [0.1, 0.55], [1, 0]);

  const strokeOpacity = useTransform(smoothScroll, [0.15, 0.5], [1, 0]);

  const nameMotion = reducedMotion
    ? undefined
    : isDesktop
      ? { y: desktopNameY, scale: desktopNameScale }
      : { y: mobileNameY, scale: mobileNameScale, opacity: mobileNameOpacity };

  const strokeMotion = reducedMotion
    ? undefined
    : isDesktop
      ? { y: desktopNameY, scale: desktopNameScale, opacity: strokeOpacity }
      : { y: mobileNameY, scale: mobileNameScale, opacity: strokeOpacity };

  return {
    reducedMotion,
    visualOpacity,
    visualMotion: reducedMotion ? undefined : { opacity: visualOpacity, y: visualY },
    nameMotion,
    strokeMotion,
  };
}
