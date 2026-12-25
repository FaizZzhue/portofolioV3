"use client";

import { useTheme } from "next-themes";
import { FolderFloat } from "@/components/ui/FolderFloat";
import { ABOUT_SOFT_SKILLS } from "@/constants/about-bento";

export const AboutSoftSkills = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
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
        folderColor={isDark ? "#5b1838" : "#be185d"}
        frontColor={isDark ? "#831843" : "#ec4899"}
        paperColor={isDark ? "#f472b6" : "#fce7f3"}
        itemColor={isDark ? "#fce7f3" : "#ffffff"}
        itemTextColor={isDark ? "#18181b" : "#831843"}
        labelColor="#ffffff"
      />
    </div>
  );
};
