import type { ReactNode } from "react";
import type { TechLogoId } from "@/types/hero";

const TECH_BRAND_MAP: Record<TechLogoId, () => ReactNode> = {
  react: () => (
    <svg viewBox="-11.5 -10.23 23 20.46" className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" aria-hidden="true">
      <circle r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  nextjs: () => (
    <svg viewBox="0 0 180 180" className="h-10 w-10 sm:h-12 sm:w-12 md:h-13 md:w-13" aria-hidden="true">
      <circle cx="90" cy="90" r="86" fill="#111111" />
      <path d="M149.5 157.5L69.1 54H54v72h12V69.4l73.8 95.3a86 86 0 0 0 9.7-7.2z" fill="#FFFFFF" />
      <rect x="115" y="54" width="12" height="58" fill="#FFFFFF" />
    </svg>
  ),
  typescript: () => (
    <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12" aria-hidden="true">
      <rect width="64" height="64" rx="10" fill="#3178C6" />
      <path
        d="M15 29h19v5h-6.6v19h-5.8V34H15v-5zm22.4 17.6c1.8 1.2 4.3 2 6.8 2 2.4 0 3.7-.9 3.7-2.2 0-1.3-1-1.9-4.1-3-4.6-1.6-7.2-3.7-7.2-7.4 0-4.3 3.5-7.4 9.1-7.4 2.8 0 5.1.6 6.7 1.4l-1.5 4.7c-1.2-.6-3-1.3-5.1-1.3-2.1 0-3.3.9-3.3 2 0 1.3 1.1 1.9 4.5 3.1 4.8 1.7 6.9 3.9 6.9 7.5 0 4.4-3.4 7.7-9.8 7.7-3.1 0-6.1-.8-7.9-1.9l1.2-5.2z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  tailwind: () => (
    <svg viewBox="0 0 54 33" className="h-9 w-11 sm:h-10 sm:w-12 md:h-11 md:w-14" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
        fill="#06B6D4"
      />
    </svg>
  ),
  nodejs: () => (
    <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12" aria-hidden="true">
      <path d="M32 4L56.2 18v28L32 60 7.8 46V18L32 4z" fill="#5FA04E" />
      <path d="M32 16l14 8.1v16.2L32 48.4 18 40.3V24.1L32 16z" fill="#FFFFFF" fillOpacity="0.22" />
      <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="sans-serif">
        JS
      </text>
    </svg>
  ),
  javascript: () => (
    <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12" aria-hidden="true">
      <rect width="64" height="64" rx="10" fill="#F7DF1E" />
      <path
        d="M34.2 46.8c1.2 2 2.8 3.5 5.6 3.5 2.4 0 3.9-1.2 3.9-2.8 0-1.9-1.5-2.6-4.1-3.7l-1.4-.6c-4.1-1.7-6.8-3.9-6.8-8.5 0-4.2 3.2-7.4 8.3-7.4 3.6 0 6.2 1.2 8 4.5l-4.4 2.8c-1-1.7-2-2.4-3.6-2.4-1.7 0-2.7 1.1-2.7 2.4 0 1.7 1.1 2.4 3.5 3.4l1.4.6c4.8 2 7.5 4.1 7.5 8.8 0 5-3.9 7.8-9.3 7.8-5.2 0-8.6-2.5-10.2-5.7l4.3-2.7zm-17.9.5c.8 1.5 1.6 2.8 3.4 2.8 1.7 0 2.8-.7 2.8-3.3V27.6h5.4v19.3c0 5.9-3.4 8.5-8.4 8.5-4.5 0-7.1-2.3-8.5-5.1l5.3-3z"
        fill="#1A1A2E"
      />
    </svg>
  ),
  framer: () => (
    <svg viewBox="0 0 24 24" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
      <path d="M4 2h16v6.5h-8L4 2z" fill="#EC4899" />
      <path d="M4 8.5h8l8 6.5H4V8.5z" fill="#BE185D" />
      <path d="M4 15h8v7l-8-7z" fill="#1A1A2E" />
    </svg>
  ),
  prisma: () => (
    <svg viewBox="0 0 24 24" className="h-10 w-10 md:h-11 md:w-11" fill="none" aria-hidden="true">
      <path
        d="M12.6 2.6L20 18.2a1.2 1.2 0 0 1-.7 1.6l-8.4 2.5a1.2 1.2 0 0 1-1.3-.5L4.1 15a1.2 1.2 0 0 1 .1-1.4L11 2.6a1 1 0 0 1 1.6 0z"
        fill="#1A1A2E"
      />
      <path d="M12.3 5.5L17.4 17l-5.7 1.7L12.3 5.5z" fill="#FFFFFF" />
    </svg>
  ),
};

interface TechBrandIconProps {
  id: TechLogoId;
}

export const TechBrandIcon = ({ id }: TechBrandIconProps) => TECH_BRAND_MAP[id]();
