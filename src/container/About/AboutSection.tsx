"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { MorphSlider, type MorphTransition } from "@/components/ui/MorphSlider";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { Shuffle, type ShuffleDirection } from "@/components/ui/Shuffle";
import { ABOUT_MORPH_TOPICS } from "@/constants/about-bento";
import { SMOOTH_EASE } from "@/constants/motion";
import { ABOUT_INTRO_LINES, PROFILE } from "@/constants/profile";
import { AboutActions } from "@/container/About/AboutActions";
import { AboutSlideSkills } from "@/container/About/AboutSlideSkills";
import { AboutSoftSkills } from "@/container/About/AboutSoftSkills";

const SHUFFLE_DIRECTIONS: readonly ShuffleDirection[] = ["up", "right", "down", "left"];
const SLIDE_TRANSITIONS: readonly MorphTransition[] = ["melt", "ripple", "shear", "swirl", "melt", "ripple", "swirl"];

export const AboutSection = () => {
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [step, setStep] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => setStep((prev) => prev + 1), 3600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const palettes = useMemo(() => ABOUT_MORPH_TOPICS.map((topic) => topic.palette), []);
  const activeTopic = ABOUT_MORPH_TOPICS[slideIndex] ?? ABOUT_MORPH_TOPICS[0];
  const activeTransition = SLIDE_TRANSITIONS[slideIndex] ?? "melt";
  const activeLine = prefersReducedMotion
    ? ABOUT_INTRO_LINES[ABOUT_INTRO_LINES.length - 1]
    : ABOUT_INTRO_LINES[step % ABOUT_INTRO_LINES.length];
  const activeDirection = SHUFFLE_DIRECTIONS[step % SHUFFLE_DIRECTIONS.length];
  const isDark = resolvedTheme === "dark";

  return (
    <section
      id="about"
      aria-label="About Achmad Faiz Yudha Ramadhan"
      className="relative z-20 flex min-h-screen w-full snap-start scroll-mt-0 flex-col justify-center overflow-x-clip border-t border-border bg-surface pt-16 pb-12 md:pt-20 md:pb-14"
    >
      {/* Wide 3-column workspace over full-section MorphSlider animation */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center px-14 sm:px-16 lg:px-20">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.55fr_1fr] lg:gap-10">
          {/* Left Column: Borderless Editorial Typography (Title & Professional Summary) */}
          <div className="order-2 w-full lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopic.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                className="space-y-4 text-center lg:text-left"
              >
                <h3 className="text-4xl font-bold leading-tight tracking-tight text-text xl:text-5xl">
                  {activeTopic.title}
                </h3>
                <p className="mx-auto max-w-[36ch] text-lg leading-relaxed font-medium text-text/90 lg:mx-0 xl:text-xl dark:text-zinc-100">
                  {activeTopic.shortSummary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Tight vertical stack (Landed Name Bay -> Shuffle -> Equal Folders) */}
          <div className="order-1 flex w-full flex-col items-center justify-center gap-7 overflow-visible py-4 text-center sm:gap-9 lg:order-2">
            {/* Top landing bay for Hero's animated display name (static fallback on reduced motion) */}
            <div className="flex min-h-[5.5rem] w-full items-center justify-center sm:min-h-[6.5rem]">
              {prefersReducedMotion && (
                <p className="text-4xl font-extrabold uppercase leading-tight tracking-tight text-text sm:text-5xl xl:text-[3.5rem]">
                  {PROFILE.fullName}
                </p>
              )}
            </div>

            {/* Middle Row: <Shuffle /> */}
            <div className="flex min-h-[4rem] w-full items-center justify-center px-2">
              <Shuffle
                key={`${activeLine}-${isDark ? "dark" : "light"}`}
                tag="h2"
                text={activeLine}
                shuffleDirection={activeDirection}
                textAlign="center"
                colorFrom={isDark ? "#fbcfe8" : "#ec4899"}
                colorTo={isDark ? "#f472b6" : "#be185d"}
                duration={0.35}
                stagger={0.03}
                shuffleTimes={1}
                rootMargin="0px"
                className="max-w-full text-2xl leading-snug sm:text-3xl xl:text-4xl"
              />
            </div>

            {/* Bottom Row: Equal-sized Soft Skills & Links folders side-by-side */}
            <div className="mt-12 flex flex-wrap items-end justify-center gap-8 overflow-visible sm:mt-16 lg:mt-20">
              <AboutSoftSkills />
              <AboutActions />
            </div>
          </div>

          {/* Right Column: Large Material Tech Stack Grid */}
          <div className="order-3 w-full">
            <AboutSlideSkills slideId={activeTopic.id} stack={activeTopic.stack} />
          </div>
        </div>
      </div>

      <MorphSlider
        palettes={palettes}
        isDark={isDark}
        transition={activeTransition}
        intensity={0.6}
        aberration={0.35}
        drift={0.4}
        autoplay={!prefersReducedMotion}
        overlayColor={isDark ? "#09090b" : "#fdf2f8"}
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
