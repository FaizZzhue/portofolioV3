import type { ReactNode } from "react";
import { TechBrandIcon } from "@/components/ui/TechBrandIcon";
import type { TechLogoId } from "@/types/hero";

const HERO_LOGO_MAP: Partial<Record<string, TechLogoId>> = {
  React: "react",
  "Next.js": "nextjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwind",
  "Node.js": "nodejs",
  JavaScript: "javascript",
  "Framer Motion": "framer",
  "Prisma ORM": "prisma",
};

const EXTRA_LOGO_MAP: Record<string, () => ReactNode> = {
  Vite: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="vite-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#41D1FF" />
          <stop offset="100%" stopColor="#BD34FE" />
        </linearGradient>
        <linearGradient id="vite-bolt" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFEA83" />
          <stop offset="100%" stopColor="#FFA800" />
        </linearGradient>
      </defs>
      <path d="M58 12L33.4 56.2a1.8 1.8 0 0 1-3.1 0L6 12a1.8 1.8 0 0 1 1.9-2.6l24 4.3 24.2-4.3A1.8 1.8 0 0 1 58 12z" fill="url(#vite-bg)" />
      <path d="M43 6L25 10l-3 18 8-2-2 15 17-24-9 2 7-13z" fill="url(#vite-bolt)" />
    </svg>
  ),
  "Express.js": () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#18181B" />
      <text x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="sans-serif">
        ex
      </text>
    </svg>
  ),
  FastAPI: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#009688" />
      <path d="M35 12L18 35h13l-2 17 17-23H33l2-17z" fill="#FFFFFF" />
    </svg>
  ),
  "REST API": () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#BE185D" />
      <path d="M18 24h20m-5-6l6 6-6 6M46 40H26m5-6l-6 6 6 6" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  JWT: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#111827" />
      <g strokeWidth="4.5" strokeLinecap="round">
        <line x1="32" y1="11" x2="32" y2="23" stroke="#FFFFFF" />
        <line x1="32" y1="41" x2="32" y2="53" stroke="#FFFFFF" />
        <line x1="14" y1="22" x2="24" y2="28" stroke="#00B9F1" />
        <line x1="40" y1="36" x2="50" y2="42" stroke="#00B9F1" />
        <line x1="50" y1="22" x2="40" y2="28" stroke="#FB015B" />
        <line x1="24" y1="36" x2="14" y2="42" stroke="#FB015B" />
      </g>
    </svg>
  ),
  "Postman / JSON": () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#FF6C37" />
      <text x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="monospace">
        {"{ }"}
      </text>
    </svg>
  ),
  PostgreSQL: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#336791" />
      <path d="M21 25c0-6 5-10 11-10s11 4 11 10v10c0 5-3 9-7 10v5h-6v-6c-5-1-9-5-9-11V25z" fill="#FFFFFF" fillOpacity="0.92" />
      <circle cx="28" cy="26" r="2.2" fill="#336791" />
      <circle cx="37" cy="26" r="2.2" fill="#336791" />
    </svg>
  ),
  MySQL: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#00758F" />
      <text x="32" y="38" textAnchor="middle" fill="#F29111" fontSize="18" fontWeight="800" fontFamily="sans-serif">
        SQL
      </text>
    </svg>
  ),
  Supabase: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#1C1C1C" />
      <path d="M36 10L16 36h16l-4 18 20-26H32l4-18z" fill="#3ECF8E" />
    </svg>
  ),
  MongoDB: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#102A1E" />
      <path d="M32 10c7 10 12 18 12 27 0 8-5 13-12 16-7-3-12-8-12-16 0-9 5-17 12-27z" fill="#47A248" />
      <path d="M32 14v40" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  Docker: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#2496ED" />
      <g fill="#FFFFFF">
        <rect x="14" y="26" width="7" height="6" rx="1" />
        <rect x="23" y="26" width="7" height="6" rx="1" />
        <rect x="32" y="26" width="7" height="6" rx="1" />
        <rect x="23" y="18" width="7" height="6" rx="1" />
        <rect x="32" y="18" width="7" height="6" rx="1" />
        <path d="M11 35h39c2 0 4-1 5-3 2 2 2 5 1 7-2 5-8 9-18 9H22c-7 0-11-5-11-13z" />
      </g>
    </svg>
  ),
  Git: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect x="10" y="10" width="44" height="44" rx="8" transform="rotate(45 32 32)" fill="#F05032" />
      <circle cx="32" cy="22" r="4" fill="#FFFFFF" />
      <circle cx="32" cy="42" r="4" fill="#FFFFFF" />
      <circle cx="42" cy="32" r="4" fill="#FFFFFF" />
      <path d="M32 22v20M32 22l10 10" stroke="#FFFFFF" strokeWidth="3.5" />
    </svg>
  ),
  GitHub: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#181717" />
      <path
        fill="#FFFFFF"
        d="M32 14a18 18 0 0 0-5.7 35.1c.9.2 1.2-.4 1.2-.9v-3.2c-5 1.1-6.1-2.1-6.1-2.1-.8-2.1-2-2.7-2-2.7-1.6-1.1.1-1.1.1-1.1 1.8.1 2.8 1.9 2.8 1.9 1.6 2.8 4.2 2 5.3 1.5.2-1.2.6-2 1.1-2.4-4-.5-8.2-2-8.2-8.9 0-2 .7-3.6 1.9-4.9-.2-.5-.8-2.3.2-4.8 0 0 1.5-.5 5 1.9a17 17 0 0 1 9.1 0c3.5-2.4 5-1.9 5-1.9 1 2.5.4 4.3.2 4.8 1.2 1.3 1.9 2.9 1.9 4.9 0 6.9-4.2 8.4-8.2 8.9.6.5 1.2 1.6 1.2 3.3v4.9c0 .5.3 1.1 1.2.9A18 18 0 0 0 32 14z"
      />
    </svg>
  ),
  "VS Code": () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#007ACC" />
      <path d="M44 13l8 4v30l-8 4-20-16-8 6-4-3 10-6-10-6 4-3 8 6 20-16zm0 11L32 32l12 8V24z" fill="#FFFFFF" />
    </svg>
  ),
  "Three.js": () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#111111" />
      <path d="M16 46L30 14l20 26-34 6zm12-10l6-12 8 10-14 2z" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinejoin="round" />
    </svg>
  ),
  Recharts: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#22B5BF" />
      <path d="M16 46V30m10 16V20m10 26V26m10 20V16" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  ),
  Sass: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#CC6699" />
      <text x="32" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontStyle="italic" fontFamily="serif">
        Sass
      </text>
    </svg>
  ),
  HTML: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d="M11 8h42l-4 42-17 6-17-6L11 8z" fill="#E34F26" />
      <path d="M32 13v39l13-4 3-35H32z" fill="#EF652A" />
      <path d="M21 20h22l-.6 6H27l.5 5h14.4l-1.3 14-8.6 2.6-8.6-2.6-.6-6.5h5.8l.3 3.2 3.1.9 3.1-.9.4-4.7H22.2L21 20z" fill="#FFFFFF" />
    </svg>
  ),
  CSS: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d="M11 8h42l-4 42-17 6-17-6L11 8z" fill="#1572B6" />
      <path d="M32 13v39l13-4 3-35H32z" fill="#33A9DC" />
      <path d="M21 20h22l-1.6 17-9.4 3-9.4-3-.5-5.5h5.8l.3 2.5 3.8 1.2 3.8-1.2.4-4.5H23l-.5-5.2h14.3l.4-3.8H21z" fill="#FFFFFF" />
    </svg>
  ),
  Figma: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect x="18" y="8" width="14" height="16" rx="7" fill="#F24E1E" />
      <rect x="32" y="8" width="14" height="16" rx="7" fill="#FF7262" />
      <rect x="18" y="24" width="14" height="16" rx="7" fill="#A259FF" />
      <circle cx="39" cy="32" r="8" fill="#1ABCFE" />
      <path d="M18 48a8 8 0 0 1 8-8h6v8a8 8 0 0 1-14 0z" fill="#0ACF83" />
    </svg>
  ),
  Java: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#1E293B" />
      <path d="M22 33h18v7a9 9 0 0 1-18 0v-7zm18 2h4a4 4 0 0 1 0 8h-4" stroke="#F89820" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M28 27c-2-3 2-5 0-9m7 9c-2-3 2-5 0-9" stroke="#5382A1" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    </svg>
  ),
  Python: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d="M31.8 10c-8.8 0-8.3 3.8-8.3 3.8v4h8.5v1.3H20.1S14 18.4 14 27.6c0 9.1 5.3 8.8 5.3 8.8h3.2v-4.3s-.2-5.3 5.2-5.3h9s5 .1 5-4.9v-8.2S42.5 10 31.8 10zm-4.7 3.1a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z" fill="#3776AB" />
      <path d="M32.2 54c8.8 0 8.3-3.8 8.3-3.8v-4H32v-1.3h11.9s6.1.7 6.1-8.5c0-9.1-5.3-8.8-5.3-8.8h-3.2v4.3s.2 5.3-5.2 5.3h-9s-5-.1-5 4.9v8.2S21.5 54 32.2 54zm4.7-3.1a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z" fill="#FFD43B" />
    </svg>
  ),
  Dart: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d="M18 18l24-8 12 12v24l-14 8H20L10 42V22l8-4z" fill="#0175C2" />
      <path d="M18 18h20l16 16v12H24L18 18z" fill="#13B9FD" />
      <path d="M18 18l6 28-14-4V22l8-4z" fill="#02569B" />
    </svg>
  ),
  Flutter: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d="M35 8L12 31l7 7L49 8H35z" fill="#54C5F8" />
      <path d="M35 30L22 43l7 7 20-20H35z" fill="#29B6F6" />
      <path d="M29 50l6 6h14L36 43l-7 7z" fill="#01579B" />
    </svg>
  ),
  Kotlin: () => (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="kotlin-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7F52FF" />
          <stop offset="50%" stopColor="#C711E1" />
          <stop offset="100%" stopColor="#E44857" />
        </linearGradient>
      </defs>
      <path d="M10 10h44L32 32l22 22H10V10z" fill="url(#kotlin-grad)" />
    </svg>
  ),
};

interface ExtendedTechIconProps {
  name: string;
}

export const ExtendedTechIcon = ({ name }: ExtendedTechIconProps) => {
  const heroId = HERO_LOGO_MAP[name];
  if (heroId) {
    return (
      <span className="flex h-full w-full items-center justify-center [&>svg]:h-full [&>svg]:w-full">
        <TechBrandIcon id={heroId} />
      </span>
    );
  }

  const renderer = EXTRA_LOGO_MAP[name];
  if (renderer) return renderer();

  return (
    <span className="flex h-full w-full items-center justify-center rounded-2xl bg-primary-dark font-mono text-sm font-extrabold text-white">
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
};
