"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MorphSlider } from "@/components/ui/MorphSlider";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { Shuffle } from "@/components/ui/Shuffle";
import { ABOUT_MORPH_TOPICS, ABOUT_SHUFFLE_DIRECTIONS, ABOUT_SLIDE_TRANSITIONS } from "@/constants/about-bento";
import { SMOOTH_EASE } from "@/constants/motion";
import { ABOUT_INTRO_LINES } from "@/constants/profile";
import { AboutActions } from "@/container/About/AboutActions";
import { AboutSlideSkills } from "@/container/About/AboutSlideSkills";
import { AboutSoftSkills } from "@/container/About/AboutSoftSkills";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";

export const AboutSection = () => {
  const prefersReducedMotion = useReducedMotion();
  const { safeIsDark } = useHydratedTheme();
  const [step, setStep] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => setStep((prev) => prev + 1), 3600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const palettes = useMemo(() => ABOUT_MORPH_TOPICS.map((topic) => topic.palette), []);
  const activeTopic = ABOUT_MORPH_TOPICS[slideIndex] ?? ABOUT_MORPH_TOPICS[0];
  const activeTransition = ABOUT_SLIDE_TRANSITIONS[slideIndex] ?? "melt";
  const activeLine = prefersReducedMotion
    ? ABOUT_INTRO_LINES[ABOUT_INTRO_LINES.length - 1]
    : ABOUT_INTRO_LINES[step % ABOUT_INTRO_LINES.length];
  const activeDirection = ABOUT_SHUFFLE_DIRECTIONS[step % ABOUT_SHUFFLE_DIRECTIONS.length];

  return (
    <section
      id="about"
      aria-label="About Achmad Faiz Yudha Ramadhan"
      className="relative z-20 flex min-h-screen min-h-[100dvh] w-full snap-start scroll-mt-0 flex-col justify-start overflow-x-clip border-t border-border bg-surface pt-20 pb-24 sm:pb-28 lg:justify-center lg:pt-20 lg:pb-14"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center px-5 sm:px-16 lg:px-20">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[1fr_1.55fr_1fr] lg:gap-10">
          <div className="order-2 w-full lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopic.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                className="space-y-3 text-center lg:space-y-4 lg:text-left"
              >
                <h3 className="text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl lg:text-4xl xl:text-5xl">
                  {activeTopic.title}
                </h3>
                <p className="mx-auto max-w-[36ch] text-sm leading-relaxed font-medium text-text/90 sm:text-base lg:mx-0 lg:text-lg xl:text-xl dark:text-zinc-100">
                  {activeTopic.shortSummary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-1 flex w-full flex-col items-center justify-center gap-4 overflow-visible text-center lg:order-2 lg:gap-9 lg:py-4">
            <div aria-hidden="true" className="min-h-[5.25rem] w-full sm:min-h-[6rem] lg:min-h-[6.5rem]" />

            <div className="flex min-h-[3rem] w-full items-center justify-center px-1 sm:min-h-[3.5rem] lg:min-h-[4rem] lg:px-2">
              <Shuffle
                key={`${activeLine}-${safeIsDark ? "dark" : "light"}`}
                tag="h2"
                text={activeLine}
                shuffleDirection={activeDirection}
                textAlign="center"
                colorFrom={safeIsDark ? "#fbcfe8" : "#ec4899"}
                colorTo={safeIsDark ? "#f472b6" : "#be185d"}
                duration={0.35}
                stagger={0.03}
                shuffleTimes={1}
                rootMargin="0px"
                className="max-w-full text-lg leading-snug sm:text-2xl lg:text-3xl xl:text-4xl"
              />
            </div>

            <div className="hidden overflow-visible lg:mt-20 lg:flex lg:flex-wrap lg:items-end lg:justify-center lg:gap-8">
              <AboutSoftSkills />
              <AboutActions />
            </div>
          </div>

          <div className="order-3 w-full lg:order-3">
            <AboutSlideSkills slideId={activeTopic.id} stack={activeTopic.stack} />
          </div>

          <div className="order-4 flex w-full flex-nowrap items-end justify-center gap-4 overflow-visible pt-4 sm:gap-8 lg:hidden">
            <div className="flex h-[108px] w-[140px] items-end justify-center sm:h-[130px] sm:w-[175px]">
              <div className="origin-bottom scale-[0.8] sm:scale-100">
                <AboutSoftSkills />
              </div>
            </div>
            <div className="flex h-[108px] w-[140px] items-end justify-center sm:h-[130px] sm:w-[175px]">
              <div className="origin-bottom scale-[0.8] sm:scale-100">
                <AboutActions />
              </div>
            </div>
          </div>
        </div>
      </div>

      <MorphSlider
        palettes={palettes}
        isDark={safeIsDark}
        transition={activeTransition}
        intensity={0.6}
        aberration={0.35}
        drift={0.4}
        autoplay={!prefersReducedMotion}
        overlayColor={safeIsDark ? "#09090b" : "#fdf2f8"}
        duration={1.1}
        ease="power2.inOut"
        scale={2.4}
        autoplayDelay={5}
        loop={true}
        radius={0}
        showCaptions={false}
        showControls
        showIndicators={false}
        onIndexChange={setSlideIndex}
      />

      <SectionWatermark />
    </section>
  );
};
