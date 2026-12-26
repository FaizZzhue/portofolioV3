"use client";

import Image from "next/image";
import { motion, type MotionStyle } from "framer-motion";
import { PROFILE } from "@/constants/profile";
import { HERO_NAME_CLASSES } from "@/constants/ui";
import { cn } from "@/lib/utils";

interface HeroPortraitStageProps {
  visualMotion?: MotionStyle;
  nameMotion?: MotionStyle;
  strokeMotion?: MotionStyle;
}

export const HeroPortraitStage = ({ visualMotion, nameMotion, strokeMotion }: HeroPortraitStageProps) => {
  const portraitSrc = PROFILE.avatarPath ?? PROFILE.logoPath;

  return (
    <>
      <motion.div
        style={nameMotion}
        className="pointer-events-none absolute inset-x-0 bottom-[9svh] z-10 origin-center px-4 sm:bottom-[11svh] will-change-transform"
      >
        <h1 id="hero-heading" className={cn(HERO_NAME_CLASSES, "text-text select-none")}>
          {PROFILE.fullName}
        </h1>
      </motion.div>

      <motion.div
        style={visualMotion}
        className="pointer-events-none relative z-20 flex w-full items-end justify-center px-2 will-change-transform"
      >
        <Image
          src={portraitSrc}
          alt={`Foto profil ${PROFILE.fullName} (${PROFILE.handle})`}
          width={820}
          height={1040}
          priority
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 72vw, 720px"
          className="h-[80svh] w-auto max-h-[960px] object-contain object-bottom drop-shadow-[0_22px_34px_rgba(190,24,93,0.14)] sm:h-[86svh] md:h-[91svh]"
        />
      </motion.div>

      {/* Locked to solid headline so only cutout-overlapping glyphs appear outlined */}
      <motion.div
        aria-hidden="true"
        style={strokeMotion}
        className="pointer-events-none absolute inset-x-0 bottom-[9svh] z-30 origin-center px-4 sm:bottom-[11svh] will-change-transform"
      >
        <p className={cn(HERO_NAME_CLASSES, "hero-stroke-text select-none")}>
          {PROFILE.fullName}
        </p>
      </motion.div>
    </>
  );
};
