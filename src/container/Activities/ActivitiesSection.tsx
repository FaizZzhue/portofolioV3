"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { SplitText } from "@/components/ui/SplitText";
import { VerticalLightBeams } from "@/components/ui/VerticalLightBeams";
import {
  ACTIVITIES,
  ACTIVITY_LEFT_LANE_META,
  ACTIVITY_MOBILE_ROTATIONS,
  ACTIVITY_RIGHT_LANE_META,
} from "@/constants/activities";
import { SMOOTH_EASE } from "@/constants/motion";
import { ActivityLightbox } from "@/container/Activities/ActivityLightbox";
import { ActivityPhotoCard } from "@/container/Activities/ActivityPhotoCard";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

export function ActivitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { safeIsDark } = useHydratedTheme();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftItems = ACTIVITIES.map((item, idx) => ({ item, idx })).filter(({ idx }) => idx % 2 === 0);
  const rightItems = ACTIVITIES.map((item, idx) => ({ item, idx })).filter(({ idx }) => idx % 2 === 1);

  const renderHeader = (headingId?: string, className?: string) => (
    <div className={cn("pointer-events-auto relative z-20 flex flex-col items-center text-center", className)}>
      <SplitText
        id={headingId}
        text="Events & Milestones"
        as="h2"
        effect="rise"
        trigger="view"
        hoverEffect="wave"
        className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
      />
    </div>
  );

  const renderFigureImage = () => (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      className="pointer-events-none flex w-full items-end justify-center overflow-visible select-none"
    >
      <Image
        src="/images/moment-center.png"
        alt="Events & Milestones"
        width={1600}
        height={1180}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 1280px"
        className={cn(
          "pointer-events-none h-auto w-[96vw] max-w-[460px] select-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)] lg:h-[86svh] lg:max-h-[960px] lg:w-auto lg:max-w-none xl:h-[91svh]",
          safeIsDark
            ? "drop-shadow-[0_22px_42px_rgba(244,114,182,0.22)]"
            : "drop-shadow-[0_22px_34px_rgba(190,24,93,0.14)]",
        )}
      />
    </motion.div>
  );

  return (
    <section
      id="activities"
      ref={sectionRef}
      aria-labelledby="activities-heading"
      className="relative z-20 flex min-h-screen min-h-[100dvh] w-full flex-col justify-center overflow-x-clip border-t border-border bg-transparent px-4 pt-20 pb-28 sm:px-6 lg:block lg:min-h-[225vh] lg:px-8 lg:pt-0 lg:pb-28 xl:px-10"
    >
      <VerticalLightBeams isDark={safeIsDark} />

      <div className="relative z-10 mx-auto hidden w-full max-w-[1480px] overflow-visible lg:block lg:min-h-[215vh]">
        <div className="pointer-events-none sticky top-0 z-10 flex h-[100svh] w-full flex-col items-center justify-end overflow-visible">
          {renderHeader("activities-heading", "absolute inset-x-0 top-[9vh]")}
          {renderFigureImage()}
        </div>

        <div className="relative z-20 -mt-[100svh] grid grid-cols-12 items-start gap-x-4 pt-[14vh] pb-[20vh]">
          <div className="col-span-3 flex flex-col items-start gap-[28vh]">
            {leftItems.map(({ item, idx }, laneIdx) => {
              const meta = ACTIVITY_LEFT_LANE_META[laneIdx % ACTIVITY_LEFT_LANE_META.length];
              return (
                <ActivityPhotoCard
                  key={item.id}
                  item={item}
                  index={idx}
                  isDark={safeIsDark}
                  rotateDeg={meta.rotate}
                  scrollYProgress={scrollYProgress}
                  parallaxRange={meta.parallax}
                  onSelect={() => setSelectedIndex(idx)}
                  className={cn("aspect-[16/10] w-full max-w-[300px]", meta.offsetClass)}
                />
              );
            })}
          </div>

          <div aria-hidden="true" className="pointer-events-none col-span-6" />

          <div className="col-span-3 flex flex-col items-end gap-[28vh] pt-[24vh]">
            {rightItems.map(({ item, idx }, laneIdx) => {
              const meta = ACTIVITY_RIGHT_LANE_META[laneIdx % ACTIVITY_RIGHT_LANE_META.length];
              return (
                <ActivityPhotoCard
                  key={item.id}
                  item={item}
                  index={idx}
                  isDark={safeIsDark}
                  rotateDeg={meta.rotate}
                  scrollYProgress={scrollYProgress}
                  parallaxRange={meta.parallax}
                  onSelect={() => setSelectedIndex(idx)}
                  className={cn("aspect-[16/10] w-full max-w-[300px]", meta.offsetClass)}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center gap-6 lg:hidden">
        {renderHeader(undefined, "-mb-2")}
        {renderFigureImage()}

        <div className="relative z-20 grid w-full grid-cols-2 gap-3.5 sm:gap-4">
          {ACTIVITIES.map((item, idx) => (
            <ActivityPhotoCard
              key={item.id}
              item={item}
              index={idx}
              isDark={safeIsDark}
              rotateDeg={ACTIVITY_MOBILE_ROTATIONS[idx % ACTIVITY_MOBILE_ROTATIONS.length]}
              onSelect={() => setSelectedIndex(idx)}
              className={cn("aspect-[4/3] w-full", idx % 2 === 1 && "translate-y-3")}
            />
          ))}
        </div>
      </div>

      <ActivityLightbox
        items={ACTIVITIES}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
      />

      <SectionSocialLinks />
      <SectionWatermark />
    </section>
  );
}
