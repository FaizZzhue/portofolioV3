"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Briefcase, FolderKanban, Home, Mail, User, X } from "lucide-react";
import { RADIAL_NAV_ITEMS } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";
import type { RadialNavId } from "@/types/portfolio";

const STAGE_SIZE = 280;
const STAGE_CENTER = STAGE_SIZE / 2;
const ORBIT_RADIUS = 104;

interface MobileRadialMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function RadialIcon({ id }: { id: RadialNavId }) {
  const iconClass = "h-5 w-5";
  if (id === "hero") return <Home className={iconClass} aria-hidden="true" />;
  if (id === "about") return <User className={iconClass} aria-hidden="true" />;
  if (id === "experience") return <Briefcase className={iconClass} aria-hidden="true" />;
  if (id === "projects") return <FolderKanban className={iconClass} aria-hidden="true" />;
  return <Mail className={iconClass} aria-hidden="true" />;
}

export const MobileRadialMenu = ({ isOpen, onToggle, onClose }: MobileRadialMenuProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { safeIsDark } = useHydratedTheme();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleNavigate = (id: RadialNavId) => {
    onClose();
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior, block: "start" });
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-radial-navigation"
        initial={false}
        animate={isOpen ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.22 }}
        className={cn(
          "fixed top-4 left-4 z-50 flex min-h-12 min-w-12 cursor-pointer items-center justify-center border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:hidden",
          isOpen ? "pointer-events-none" : "pointer-events-auto",
        )}
      >
        <Image
          src={PROFILE.logoPath}
          alt={`${PROFILE.handle} menu`}
          width={56}
          height={56}
          priority
          className="h-12 w-auto object-contain drop-shadow-[0_8px_22px_rgba(236,72,153,0.2)] sm:h-14"
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-radial-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile radial navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.22 }}
            onClick={onClose}
            className={cn(
              "fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md md:hidden",
              safeIsDark ? "bg-zinc-950/75" : "bg-zinc-900/45",
            )}
          >
            <div
              onClick={(event) => event.stopPropagation()}
              style={{ width: STAGE_SIZE, height: STAGE_SIZE }}
              className="relative flex items-center justify-center"
            >
              <svg
                viewBox={`0 0 ${STAGE_SIZE} ${STAGE_SIZE}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {RADIAL_NAV_ITEMS.map((item, index) => {
                  const rad = (item.angleDeg * Math.PI) / 180;
                  const x2 = STAGE_CENTER + Math.cos(rad) * ORBIT_RADIUS;
                  const y2 = STAGE_CENTER + Math.sin(rad) * ORBIT_RADIUS;
                  return (
                    <motion.line
                      key={item.id}
                      x1={STAGE_CENTER}
                      y1={STAGE_CENTER}
                      x2={x2}
                      y2={y2}
                      stroke={safeIsDark ? "rgba(244,114,182,0.45)" : "rgba(255,255,255,0.65)"}
                      strokeWidth="1.5"
                      initial={prefersReducedMotion ? { opacity: 1 } : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.26,
                        delay: prefersReducedMotion ? 0 : index * 0.03,
                      }}
                    />
                  );
                })}
              </svg>

              {RADIAL_NAV_ITEMS.map((item, index) => {
                const rad = (item.angleDeg * Math.PI) / 180;
                const offsetX = Math.cos(rad) * ORBIT_RADIUS;
                const offsetY = Math.sin(rad) * ORBIT_RADIUS;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-label={item.label}
                    initial={prefersReducedMotion ? { opacity: 0, x: offsetX, y: offsetY } : { opacity: 0, scale: 0.35, x: 0, y: 0 }}
                    animate={{ opacity: 1, scale: 1, x: offsetX, y: offsetY }}
                    exit={prefersReducedMotion ? { opacity: 0, x: offsetX, y: offsetY } : { opacity: 0, scale: 0.35, x: 0, y: 0 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: "spring", stiffness: 360, damping: 24, delay: index * 0.035 }
                    }
                    className="group absolute flex flex-col items-center gap-1.5 focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-full border shadow-lg transition-transform duration-150 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-primary",
                        safeIsDark ? item.darkClass : item.lightClass,
                      )}
                    >
                      <RadialIcon id={item.id} />
                    </span>
                    <span className="rounded-full bg-zinc-950/75 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-xs">
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}

              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, rotate: 90 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.12 }
                    : { type: "spring", stiffness: 380, damping: 26 }
                }
                className={cn(
                  "relative z-10 flex h-14 w-14 items-center justify-center rounded-full border shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  safeIsDark
                    ? "border-pink-300/30 bg-[#1a0d16] text-pink-100"
                    : "border-white/25 bg-zinc-900 text-white",
                )}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
