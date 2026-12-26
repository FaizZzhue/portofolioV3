export const DECRYPT_GLYPHS = "01/<>_#[]+=*";

export const DEPTH_CAROUSEL_SWIPE_THRESHOLD = 45;
export const DEPTH_CAROUSEL_AUTOPLAY_MS = 3500;

export const TECH_TEXT_SPECK_OFFSETS = [
  "-top-2 -left-1.5",
  "-top-2.5 right-0",
  "bottom-0 -left-2",
  "-bottom-2 -right-1",
] as const;

export const TEAR_TICKET_CONFIG = {
  threshold: 84,
  maxDragX: 140,
  bgSrc: "/images/ticket-bg.jpg",
} as const;

export const ABOUT_SLIDE_FLOAT_OFFSETS = [-5, 5, -4, 7, -5, 4] as const;

export const FLOATING_CONTROL_BTN_CLASSES =
  "h-11 w-11 border-zinc-700/60 bg-zinc-900 text-white shadow-lg transition-colors duration-200 hover:border-primary hover:bg-zinc-800 hover:text-primary-light dark:border-zinc-200 dark:bg-white dark:text-zinc-900 dark:hover:border-primary dark:hover:bg-pink-50 dark:hover:text-primary-dark";

export const HERO_NAME_CLASSES =
  "mx-auto max-w-6xl text-center text-[clamp(1.85rem,7.2vw,5.75rem)] font-extrabold uppercase leading-[1.1] tracking-tight sm:leading-[1.03] md:leading-[0.98]";

export const FOLDER_SPREAD_OFFSETS = [
  { x: -118, y: -116, rotate: -11 },
  { x: 0, y: -134, rotate: 0 },
  { x: 118, y: -116, rotate: 11 },
] as const;

export const FOLDER_COMPACT_SPREAD_OFFSETS = [
  { x: -70, y: -108, rotate: -9 },
  { x: 0, y: -126, rotate: 0 },
  { x: 70, y: -108, rotate: 9 },
] as const;

export const FOLDER_CLOSED_OFFSETS = [
  { x: -4, y: 8, rotate: -3 },
  { x: 0, y: 6, rotate: 0 },
  { x: 4, y: 8, rotate: 3 },
] as const;
