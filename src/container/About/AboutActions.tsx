"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Folder, type FolderItem } from "@/components/ui/Folder";
import { ABOUT_FOLDER_LINK_ITEMS } from "@/constants/about";
import { CvPreviewModal } from "@/container/About/CvPreviewModal";
import { CvPaperPreview, GithubPaperPreview, LinkedinPaperPreview } from "@/container/About/FolderPaperPreviews";
import type { AboutFolderLinkId } from "@/types/portfolio";

const PREVIEW_COMPONENTS: Record<AboutFolderLinkId, ReactNode> = {
  cv: <CvPaperPreview />,
  github: <GithubPaperPreview />,
  linkedin: <LinkedinPaperPreview />,
};

export const AboutActions = () => {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const folderItems = useMemo<readonly FolderItem[]>(
    () =>
      ABOUT_FOLDER_LINK_ITEMS.map((entry) => ({
        ...entry,
        download: entry.id === "cv" ? false : entry.download,
        preview: PREVIEW_COMPONENTS[entry.id],
        onSelect:
          entry.id === "cv"
            ? (event) => {
                event.preventDefault();
                setCvModalOpen(true);
              }
            : undefined,
      })),
    [],
  );

  return (
    <div className="relative z-30 inline-flex items-end justify-center overflow-visible">
      <Folder
        items={folderItems}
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

      <CvPreviewModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
};
