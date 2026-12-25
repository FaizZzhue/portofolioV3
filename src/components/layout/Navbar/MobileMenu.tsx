"use client";

import { ALL_NAV_ITEMS } from "@/constants/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => (
  <div
    id="mobile-navigation"
    aria-hidden={!isOpen}
    className={cn(
      "fixed inset-0 z-40 flex flex-col items-center justify-center bg-background/95 backdrop-blur-md transition-opacity duration-300 md:hidden",
      isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
    )}
  >
    <ul className="flex list-none flex-col items-center gap-8">
      {ALL_NAV_ITEMS.map((navLink) => (
        <li key={navLink.id}>
          <a
            href={`#${navLink.id}`}
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            className="text-2xl font-semibold uppercase tracking-[0.2em] text-text transition-colors hover:text-primary-dark"
          >
            {navLink.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);
