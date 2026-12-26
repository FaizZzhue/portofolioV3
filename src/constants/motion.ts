import type { CardTiltState } from "@/types/intro";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;
export const METEOR_EASE = [0.16, 1, 0.3, 1] as const;

export const INTRO_TIMINGS_MS = {
  cardStart: 850,
  idleStart: 1600,
  exitStart: 3300,
  doneAt: 4150,
} as const;

export const HERO_SCROLL_SPRING = {
  stiffness: 135,
  damping: 26,
  mass: 0.35,
} as const;

export const LOGO_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.9,
} as const;

export const MAGNET_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.85,
} as const;

export const INITIAL_CARD_TILT: CardTiltState = {
  rotateX: 6,
  rotateY: -8,
  glareX: 35,
  glareY: 25,
};

export interface AmbientMeteorSpec {
  readonly id: string;
  readonly startX: string;
  readonly startY: string;
  readonly travelX: number;
  readonly travelY: number;
  readonly trailWidth: number;
  readonly duration: number;
  readonly delay: number;
  readonly peakOpacity: number;
}

export const AMBIENT_METEORS: readonly AmbientMeteorSpec[] = [
  { id: "m1", startX: "18%", startY: "-8%", travelX: -240, travelY: 215, trailWidth: 110, duration: 1.35, delay: 0.1, peakOpacity: 0.55 },
  { id: "m2", startX: "78%", startY: "-6%", travelX: -280, travelY: 250, trailWidth: 135, duration: 1.55, delay: 0.35, peakOpacity: 0.5 },
  { id: "m3", startX: "92%", startY: "26%", travelX: -260, travelY: 230, trailWidth: 95, duration: 1.25, delay: 0.65, peakOpacity: 0.45 },
  { id: "m4", startX: "44%", startY: "-10%", travelX: -230, travelY: 205, trailWidth: 85, duration: 1.45, delay: 0.95, peakOpacity: 0.42 },
  { id: "m5", startX: "86%", startY: "52%", travelX: -250, travelY: 220, trailWidth: 105, duration: 1.3, delay: 1.25, peakOpacity: 0.48 },
  { id: "m6", startX: "62%", startY: "8%", travelX: -220, travelY: 195, trailWidth: 90, duration: 1.5, delay: 1.55, peakOpacity: 0.4 },
];
