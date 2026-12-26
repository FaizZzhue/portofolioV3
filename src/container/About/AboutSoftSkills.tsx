"use client";

import { FolderFloat } from "@/components/ui/FolderFloat";
import { ABOUT_SOFT_SKILLS } from "@/constants/about-bento";

export const AboutSoftSkills = () => (
  <div className="relative z-30 inline-flex items-end justify-center overflow-visible">
    <FolderFloat
      items={ABOUT_SOFT_SKILLS}
      label="Soft Skills"
      sublabel={`${ABOUT_SOFT_SKILLS.length} skills`}
      width={175}
      height={130}
      radius={14}
      flapAngle={34}
      restAngle={16}
      lift={24}
      spread={150}
      tilt={8}
      drift={0.5}
      physics
      defaultOpen={false}
      trigger="hover"
      closeOnSelect={false}
      folderColor="var(--folder-bg)"
      frontColor="var(--folder-front)"
      paperColor="var(--folder-paper)"
      itemColor="var(--folder-pill-bg)"
      itemTextColor="var(--folder-pill-text)"
      labelColor="#ffffff"
    />
  </div>
);
