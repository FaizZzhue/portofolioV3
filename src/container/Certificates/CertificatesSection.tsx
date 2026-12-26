"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DepthCarousel } from "@/components/ui/DepthCarousel";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { ShinyText } from "@/components/ui/ShinyText";
import { CERTIFICATE_CATEGORIES, CERTIFICATES } from "@/constants/certificates";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";
import type { CertificateCategory } from "@/types/portfolio";

export function CertificatesSection() {
  const { safeIsDark } = useHydratedTheme();
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>("All");

  const filteredCertificates = useMemo(
    () =>
      activeCategory === "All"
        ? CERTIFICATES
        : CERTIFICATES.filter((cert) => cert.category === activeCategory),
    [activeCategory],
  );

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative z-20 flex min-h-screen min-h-[100dvh] w-full flex-col justify-center overflow-x-clip border-t border-border bg-transparent px-4 pt-24 pb-28 sm:px-6 md:py-28 lg:px-20"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-8">
        <div className="text-center">
          <ShinyText
            id="certificates-heading"
            text="Awards & Credentials"
            as="h2"
            speed={3}
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className={cn(
            "inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border p-1.5 backdrop-blur-md",
            safeIsDark
              ? "border-pink-400/20 bg-[#140a11]/75"
              : "border-primary/20 bg-white/80",
          )}
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isSelected ? "text-white" : "text-text-muted hover:text-text",
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: "spring", stiffness: 340, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-primary-dark shadow-xs dark:bg-primary"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <DepthCarousel key={activeCategory} items={filteredCertificates} isDark={safeIsDark} />
      </div>

      <SectionSocialLinks />
      <SectionWatermark />
    </section>
  );
}
