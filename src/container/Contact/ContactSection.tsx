"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { MoltenMetal } from "@/components/ui/MoltenMetal";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { StrokeText } from "@/components/ui/StrokeText";
import { TearTicket } from "@/components/ui/TearTicket";
import { SMOOTH_EASE } from "@/constants/motion";
import { ContactForm } from "@/container/Contact/ContactForm";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const { safeIsDark } = useHydratedTheme();
  const [isTorn, setIsTorn] = useState(false);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 flex min-h-screen min-h-[100dvh] w-full flex-col justify-center overflow-hidden border-t border-border bg-[#fff8fb] px-4 pt-24 pb-28 sm:px-6 md:py-28 lg:px-20 dark:bg-[#09090b]"
    >
      <MoltenMetal isDark={safeIsDark} />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <div className="space-y-3">
          <StrokeText
            id="contact-heading"
            text="Let's build your next big idea"
            accentWords={["next", "big", "idea"]}
            as="h2"
            className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl"
          />
        </div>

        <div className="w-full pt-2 text-left">
          <AnimatePresence mode="wait">
            {!isTorn ? (
              <motion.div
                key="contact-ticket"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.96 }}
                transition={{ duration: prefersReducedMotion ? 0.14 : 0.32, ease: SMOOTH_EASE }}
                className="flex w-full justify-center py-2"
              >
                <TearTicket isDark={safeIsDark} onTear={() => setIsTorn(true)} />
              </motion.div>
            ) : (
              <motion.div
                key="contact-form"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: prefersReducedMotion ? 0.14 : 0.38, ease: SMOOTH_EASE }}
                className="mx-auto w-full max-w-xl space-y-3"
              >
                <ContactForm />
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setIsTorn(false)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-text-muted transition-colors hover:text-primary-dark dark:hover:text-pink-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Show ticket again</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <SectionSocialLinks />
      <SectionWatermark />
    </section>
  );
}
