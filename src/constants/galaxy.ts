export const GALAXY_LIGHT_STAR_COLORS: readonly [string, string, string, string] = [
  "#ec4899",
  "#be185d",
  "#f472b6",
  "#831843",
];

export const GALAXY_DARK_STAR_COLORS: readonly [string, string, string, string] = [
  "#ffffff",
  "#fbcfe8",
  "#f472b6",
  "#db2777",
];

export const GALAXY_CONFIG = {
  transparent: true,
  density: 0.9,
  glowIntensity: 0.25,
  starSize: 0.9,
  twinkleIntensity: 0.35,
  starSpeed: 0.35,
  speed: 0.8,
  rotationSpeed: 0.05,
  layers: 4,
  mouseInteraction: true,
  mouseRepulsion: true,
  repulsionStrength: 1.5,
  clickWarp: false,
  intro: false,
  lightOpacity: 0.55,
  darkOpacity: 0.85,
} as const;
