"use client";

import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FloatingControls } from "@/components/layout/FloatingControls";
import { MobileMenu } from "@/components/layout/Navbar/MobileMenu";
import { NavLinks } from "@/components/layout/Navbar/NavLinks";
import { SMOOTH_EASE } from "@/constants/motion";
import { NAV_LEFT, NAV_RIGHT } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";
import { useNavbarState } from "@/hooks/useNavbarState";
import { cn } from "@/lib/utils";

const LOGO_SPRING = { type: "spring", stiffness: 260, damping: 28, mass: 0.9 } as const;

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { isOpen, showNavbar, toggleMenu, closeMenu } = useNavbarState();

  return (
    <LayoutGroup>
      {/* Standalone left-side Hero logo while viewport is within #hero */}
      {!showNavbar && (
        <motion.a
          layoutId={prefersReducedMotion ? undefined : "portfolio-logo"}
          href="#about"
          aria-label={`${PROFILE.handle} portfolio logo`}
          initial={prefersReducedMotion ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
          transition={prefersReducedMotion ? { duration: 0.15 } : LOGO_SPRING}
          className="fixed top-5 left-5 z-40 flex items-center sm:top-7 sm:left-8 md:top-8 md:left-10"
        >
          <Image
            src={PROFILE.logoPath}
            alt={`${PROFILE.handle} logo`}
            width={68}
            height={68}
            priority
            className="h-14 w-auto object-contain drop-shadow-[0_8px_22px_rgba(236,72,153,0.2)] sm:h-16 md:h-[68px]"
          />
        </motion.a>
      )}

      {/* Full Navbar hidden on Hero, glides smoothly in when scrolling past #hero */}
      <motion.header
        initial={false}
        animate={
          showNavbar
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: prefersReducedMotion ? 0 : -24 }
        }
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.42, ease: SMOOTH_EASE }}
        aria-hidden={!showNavbar}
        className={cn(
          "fixed top-0 right-0 left-0 z-50",
          showNavbar ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="relative mx-auto flex items-center justify-between border-b border-border bg-background/92 px-6 py-4 shadow-xs backdrop-blur-md md:justify-center md:gap-10"
        >
          <div className="hidden md:flex">
            <NavLinks items={NAV_LEFT} />
          </div>

          <div className="flex h-11 min-w-[44px] items-center justify-center">
            {showNavbar && (
              <motion.a
                layoutId={prefersReducedMotion ? undefined : "portfolio-logo"}
                href="#hero"
                aria-label={`${PROFILE.handle} home`}
                transition={prefersReducedMotion ? { duration: 0.15 } : LOGO_SPRING}
                className="flex items-center gap-2 transition-opacity hover:opacity-80"
              >
                <Image
                  src={PROFILE.logoPath}
                  alt={`${PROFILE.handle} logo`}
                  width={44}
                  height={44}
                  priority
                  className="h-11 w-auto object-contain"
                />
              </motion.a>
            )}
          </div>

          <div className="hidden md:flex">
            <NavLinks items={NAV_RIGHT} />
          </div>

          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-text transition-colors hover:border-primary hover:text-primary"
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu isOpen={isOpen && showNavbar} onClose={closeMenu} />
      <FloatingControls showScrollTop={showNavbar} />
    </LayoutGroup>
  );
}
