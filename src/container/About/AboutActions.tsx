"use client";

import type { ReactNode } from "react";
import { Folder, type FolderItem } from "@/components/ui/Folder";
import { ABOUT_FOLDER_LINK_ITEMS } from "@/constants/about";
import { CvPaperPreview, GithubPaperPreview, LinkedinPaperPreview } from "@/container/About/FolderPaperPreviews";
import type { AboutFolderLinkId } from "@/types/portfolio";

const PREVIEW_COMPONENTS: Record<AboutFolderLinkId, ReactNode> = {
  cv: <CvPaperPreview />,
  github: <GithubPaperPreview />,
  linkedin: <LinkedinPaperPreview />,
};

const FOLDER_ITEMS: readonly FolderItem[] = ABOUT_FOLDER_LINK_ITEMS.map((entry) => ({
  ...entry,
  preview: PREVIEW_COMPONENTS[entry.id],
}));

export const AboutActions = () => (
  <div className="relative z-30 inline-flex items-end justify-center overflow-visible">
    <Folder
      items={FOLDER_ITEMS}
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
      color="var(--folder-front)"
      paperColor="#ffffff"
      peek
      intro
      draggable
      zoomOnClick
    />
  </div>
);
