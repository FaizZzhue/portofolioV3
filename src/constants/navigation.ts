import type { NavItem, RadialNavItem } from "@/types/portfolio";

export const NAV_LEFT: readonly NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
];

export const NAV_RIGHT: readonly NavItem[] = [
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const ALL_NAV_ITEMS: readonly NavItem[] = [...NAV_LEFT, ...NAV_RIGHT];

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
    angleDeg: -18,
    lightClass: "bg-[#fecdd3] text-[#881337] border-[#fb7185]/50",
    darkClass: "bg-[#fb7185] text-[#180711] border-[#fecdd3]/50",
  },
  {
    id: "experience",
    label: "Experience",
    angleDeg: 54,
    lightClass: "bg-[#f5d0fe] text-[#701a75] border-[#e879f9]/50",
    darkClass: "bg-[#e879f9] text-[#180711] border-[#f5d0fe]/50",
  },
  {
    id: "projects",
    label: "Projects",
    angleDeg: 126,
    lightClass: "bg-[#fce7f3] text-[#9d174d] border-[#ec4899]/45",
    darkClass: "bg-[#f9a8d4] text-[#180711] border-[#fce7f3]/50",
  },
  {
    id: "contact",
    label: "Contact",
    angleDeg: 198,
    lightClass: "bg-[#ffe4e6] text-[#9f1239] border-[#f43f5e]/45",
    darkClass: "bg-[#ec4899] text-white border-[#fbcfe8]/40",
  },
];
