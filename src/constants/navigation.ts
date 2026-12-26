import type { NavItem, RadialNavItem } from "@/types/portfolio";

export const NAV_LEFT: readonly NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "activities", label: "Activities" },
];

export const NAV_RIGHT: readonly NavItem[] = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const ALL_NAV_ITEMS: readonly NavItem[] = [...NAV_LEFT, ...NAV_RIGHT];

export const RADIAL_MENU_GEOMETRY = {
  stageSize: 310,
  stageCenter: 155,
  orbitRadius: 114,
} as const;

export const RADIAL_NAV_ITEMS: readonly RadialNavItem[] = [
  {
    id: "hero",
    label: "Home",
    angleDeg: -90,
    lightClass: "bg-[#fbcfe8] text-[#831843] border-[#f472b6]/50",
    darkClass: "bg-[#f472b6] text-[#180711] border-[#fbcfe8]/50",
  },
  {
    id: "about",
    label: "About",
    angleDeg: -38.57,
    lightClass: "bg-[#fecdd3] text-[#881337] border-[#fb7185]/50",
    darkClass: "bg-[#fb7185] text-[#180711] border-[#fecdd3]/50",
  },
  {
    id: "experience",
    label: "Experience",
    angleDeg: 12.86,
    lightClass: "bg-[#f5d0fe] text-[#701a75] border-[#e879f9]/50",
    darkClass: "bg-[#e879f9] text-[#180711] border-[#f5d0fe]/50",
  },
  {
    id: "activities",
    label: "Activities",
    angleDeg: 64.29,
    lightClass: "bg-[#fde2e4] text-[#9d174d] border-[#f472b6]/50",
    darkClass: "bg-[#f472b6] text-[#180711] border-[#fce7f3]/50",
  },
  {
    id: "projects",
    label: "Projects",
    angleDeg: 115.71,
    lightClass: "bg-[#fce7f3] text-[#9d174d] border-[#ec4899]/45",
    darkClass: "bg-[#f9a8d4] text-[#180711] border-[#fce7f3]/50",
  },
  {
    id: "certificates",
    label: "Certificates",
    angleDeg: 167.14,
    lightClass: "bg-[#fae8ff] text-[#86198f] border-[#d946ef]/45",
    darkClass: "bg-[#e879f9] text-[#180711] border-[#fae8ff]/50",
  },
  {
    id: "contact",
    label: "Contact",
    angleDeg: 218.57,
    lightClass: "bg-[#ffe4e6] text-[#9f1239] border-[#f43f5e]/45",
    darkClass: "bg-[#ec4899] text-white border-[#fbcfe8]/40",
  },
];
