"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { CV_DOCUMENT, CV_DOWNLOAD_FILENAME, CV_FILE_URL } from "@/constants/cv";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";
import type { CvEntry } from "@/types/portfolio";

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CvSectionHeading = ({ title }: { title: string }) => (
  <h5 className="border-b border-border pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary-dark dark:text-pink-300">
    {title}
  </h5>
);

const CvEntryList = ({ entries }: { entries: readonly CvEntry[] }) => (
  <div className="space-y-4">
    {entries.map((entry) => (
      <div key={`${entry.role}-${entry.organization}`} className="space-y-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <p className="text-sm font-bold leading-snug">{entry.role}</p>
          <span className="font-mono text-[11px] font-medium text-text-muted">{entry.period}</span>
        </div>
        <p className="text-xs font-semibold text-primary-dark dark:text-pink-300">{entry.organization}</p>
        <ul className="space-y-1 text-xs leading-relaxed text-text-muted sm:text-[13px]">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export const CvPreviewModal = ({ isOpen, onClose }: CvPreviewModalProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { mounted, safeIsDark } = useHydratedTheme();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-preview-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.3, ease: SMOOTH_EASE }}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              "flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl",
              safeIsDark
                ? "border-pink-400/25 bg-[#120b10] text-zinc-100"
                : "border-zinc-200 bg-white text-zinc-900",
            )}
          >
            <div
              className={cn(
                "flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3.5 sm:px-6",
                safeIsDark ? "border-white/10 bg-[#180f16]" : "border-zinc-200 bg-[#fafafa]",
              )}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary-dark dark:text-pink-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 id="cv-preview-title" className="truncate text-sm font-bold tracking-tight sm:text-base">
                    Curriculum Vitae
                  </h3>
                  <p className="truncate font-mono text-[11px] text-text-muted">{CV_DOWNLOAD_FILENAME}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={CV_FILE_URL}
                  download={CV_DOWNLOAD_FILENAME}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary-dark px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-primary dark:bg-primary dark:hover:bg-primary-dark"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <a
                  href={CV_FILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                    safeIsDark
                      ? "border-white/15 text-zinc-200 hover:border-pink-400 hover:text-pink-300"
                      : "border-zinc-300 text-zinc-700 hover:border-primary hover:text-primary-dark",
                  )}
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                  <span className="sm:hidden">PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors",
                    safeIsDark
                      ? "border-white/15 text-zinc-200 hover:border-pink-400 hover:bg-pink-500/20"
                      : "border-zinc-300 text-zinc-700 hover:border-primary hover:bg-pink-50",
                  )}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <article
                className={cn(
                  "mx-auto max-w-2xl space-y-6 rounded-xl border p-5 sm:p-8",
                  safeIsDark ? "border-white/10 bg-[#171016]" : "border-zinc-200 bg-white shadow-xs",
                )}
              >
                <header className="space-y-2.5 border-b border-border pb-5">
                  <h4 className="text-lg font-extrabold tracking-tight sm:text-2xl">
                    {CV_DOCUMENT.fullName}
                  </h4>
                  <p className="font-mono text-[11px] leading-relaxed text-text-muted sm:text-xs">
                    {CV_DOCUMENT.location} · {CV_DOCUMENT.phone} · {CV_DOCUMENT.email} · {CV_DOCUMENT.handle}
                  </p>
                  <p className="text-xs leading-relaxed text-text-muted sm:text-[13px]">
                    {CV_DOCUMENT.summary}
                  </p>
                </header>

                <section className="space-y-3">
                  <CvSectionHeading title="Pengalaman Kerja & Project" />
                  <CvEntryList entries={CV_DOCUMENT.workAndProjects} />
                </section>

                <section className="space-y-3">
                  <CvSectionHeading title="Pengalaman Organisasi" />
                  <CvEntryList entries={CV_DOCUMENT.organizations} />
                </section>

                <section className="space-y-3">
                  <CvSectionHeading title="Kemampuan" />
                  <div className="space-y-2.5">
                    {CV_DOCUMENT.skills.map((group) => (
                      <div key={group.category} className="space-y-1.5">
                        <p className="text-xs font-bold">{group.category}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className={cn(
                                "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                                safeIsDark
                                  ? "border-white/15 bg-white/5 text-pink-100"
                                  : "border-zinc-200 bg-zinc-50 text-zinc-700",
                              )}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-2">
                  <CvSectionHeading title="Pendidikan" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div>
                      <p className="font-bold">{CV_DOCUMENT.education.degree}</p>
                      <p className="text-xs text-text-muted">{CV_DOCUMENT.education.institution}</p>
                    </div>
                    <span className="font-mono text-xs text-text-muted">{CV_DOCUMENT.education.period}</span>
                  </div>
                </section>

                <section className="space-y-2">
                  <CvSectionHeading title="Penghargaan" />
                  <ul className="space-y-1.5 text-xs leading-relaxed text-text-muted sm:text-[13px]">
                    {CV_DOCUMENT.awards.map((award) => (
                      <li key={award} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
