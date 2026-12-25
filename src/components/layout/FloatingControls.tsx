"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";

const FLOATING_BTN_CLASSES =
  "h-11 w-11 border-zinc-700/60 bg-zinc-900 text-white shadow-lg transition-colors duration-200 hover:border-primary hover:bg-zinc-800 hover:text-primary-light dark:border-zinc-200 dark:bg-white dark:text-zinc-900 dark:hover:border-primary dark:hover:bg-pink-50 dark:hover:text-primary-dark";

interface FloatingControlsProps {
  showScrollTop: boolean;
}

export const FloatingControls = ({ showScrollTop }: FloatingControlsProps) => {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollTop = () => {
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50">
        <AnimatedThemeToggler variant="circle" duration={450} className={FLOATING_BTN_CLASSES} />
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={handleScrollTop}
            aria-label="Scroll back to top"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 14 }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: SMOOTH_EASE }}
            className={cn(
              "fixed right-6 bottom-6 z-50 inline-flex cursor-pointer items-center justify-center rounded-full border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              FLOATING_BTN_CLASSES,
            )}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
