"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { INTRO_TIMINGS_MS } from "@/constants/motion";
import { setIntroDone } from "@/lib/intro-store";
import type { IntroPhase } from "@/types/intro";

export function useIntroPhase() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("meteor");

  useEffect(() => {
    if (prefersReducedMotion) {
      setIntroDone(true);
      return;
    }

    setIntroDone(false);
    const cardTimer = window.setTimeout(() => setPhase("falling"), INTRO_TIMINGS_MS.cardStart);
    const idleTimer = window.setTimeout(() => setPhase("idle"), INTRO_TIMINGS_MS.idleStart);
    const transitionTimer = window.setTimeout(() => setPhase("transitioning"), INTRO_TIMINGS_MS.exitStart);
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      setIntroDone(true);
    }, INTRO_TIMINGS_MS.doneAt);

    return () => {
      window.clearTimeout(cardTimer);
      window.clearTimeout(idleTimer);
      window.clearTimeout(transitionTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  const heroRevealed = Boolean(prefersReducedMotion) || phase === "transitioning" || phase === "done";

  return { phase, heroRevealed };
}
