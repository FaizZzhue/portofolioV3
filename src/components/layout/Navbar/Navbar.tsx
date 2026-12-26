"use client";

import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { FloatingControls } from "@/components/layout/FloatingControls";
import { MobileRadialMenu } from "@/components/layout/Navbar/MobileRadialMenu";
import { NavLinks } from "@/components/layout/Navbar/NavLinks";
import { LOGO_SPRING, SMOOTH_EASE } from "@/constants/motion";
import { NAV_LEFT, NAV_RIGHT } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";
import { useNavbarState } from "@/hooks/useNavbarState";
import { useIntroDone } from "@/lib/intro-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const isIntroDone = useIntroDone();
  const { isOpen, showNavbar, toggleMenu, closeMenu } = useNavbarState();
  const navVisible = isIntroDone && showNavbar;

  return (
    <LayoutGroup>
      {isIntroDone && !showNavbar && (
        <motion.a
          layoutId={prefersReducedMotion ? undefined : "portfolio-logo"}
          href="#about"
          aria-label={`${PROFILE.handle} portfolio logo`}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
          transition={prefersReducedMotion ? { duration: 0.15 } : LOGO_SPRING}
          className="fixed top-7 left-8 z-40 hidden items-center md:top-8 md:left-10 md:flex"
        >
          <Image
            src={PROFILE.logoPath}
            alt={`${PROFILE.handle} logo`}
            width={68}
            height={68}
            priority
            className="h-16 w-auto object-contain drop-shadow-[0_8px_22px_rgba(236,72,153,0.2)] md:h-[68px]"
          />
        </motion.a>
      )}

      <motion.header
        initial={false}
        animate={
          navVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: prefersReducedMotion ? 0 : -24 }
        }
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.42, ease: SMOOTH_EASE }}
        aria-hidden={!navVisible}
        className={cn(
          "fixed top-0 right-0 left-0 z-50 hidden md:block",
          navVisible ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="relative mx-auto flex items-center justify-center gap-10 border-b border-border bg-background/92 px-6 py-4 shadow-xs backdrop-blur-md"
        >
          <div className="flex">
            <NavLinks items={NAV_LEFT} />
          </div>

          <div className="flex h-11 min-w-[44px] items-center justify-center">
            {navVisible && (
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

          <div className="flex">
            <NavLinks items={NAV_RIGHT} />
          </div>
        </nav>
      </motion.header>

      {isIntroDone && (
        <MobileRadialMenu isOpen={isOpen} onToggle={toggleMenu} onClose={closeMenu} />
      )}
      {isIntroDone && <FloatingControls showScrollTop={showNavbar} />}
    </LayoutGroup>
  );
}
