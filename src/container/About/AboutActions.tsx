"use client";

import { useTheme } from "next-themes";
import { Folder, type FolderItem } from "@/components/ui/Folder";
import { ABOUT_LINKS, ABOUT_PREVIEW_IMAGES } from "@/constants/about";
import { CvPaperPreview, GithubPaperPreview, LinkedinPaperPreview } from "@/container/About/FolderPaperPreviews";

const ABOUT_FOLDER_ITEMS: readonly FolderItem[] = [
  {
    id: "cv",
    label: "CV",
    image: ABOUT_PREVIEW_IMAGES.cv ?? undefined,
    preview: <CvPaperPreview />,
    href: ABOUT_LINKS.cvPath,
    download: true,
  },
  {
    id: "github",
    label: "GitHub",
    image: ABOUT_PREVIEW_IMAGES.github ?? undefined,
    preview: <GithubPaperPreview />,
    href: ABOUT_LINKS.githubUrl,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    image: ABOUT_PREVIEW_IMAGES.linkedin ?? undefined,
    preview: <LinkedinPaperPreview />,
    href: ABOUT_LINKS.linkedinUrl,
    external: true,
  },
];

export const AboutActions = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="relative z-30 inline-flex items-end justify-center overflow-visible">
      <Folder
        items={ABOUT_FOLDER_ITEMS}
        label="Links"
        width={175}
        height={130}
        defaultOpen={false}
        mode="flap"
        variant="glass"
        frost={0.25}
        layout="spread"
        openOn="hover"
        size={1}
        color={isDark ? "#831843" : "#ec4899"}
        paperColor="#ffffff"
        theme={isDark ? "dark" : "light"}
        peek
        intro
        draggable
        zoomOnClick
      />
    </div>
  );
};
