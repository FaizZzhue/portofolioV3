import type { NavItem } from "@/types/portfolio";

export const NAV_LEFT: readonly NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
];

export const NAV_RIGHT: readonly NavItem[] = [
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const ALL_NAV_ITEMS: readonly NavItem[] = [...NAV_LEFT, ...NAV_RIGHT];
