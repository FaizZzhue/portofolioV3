"use client";

import { Galaxy } from "@/components/ui/Galaxy";
import { GALAXY_CONFIG, GALAXY_DARK_STAR_COLORS, GALAXY_LIGHT_STAR_COLORS } from "@/constants/galaxy";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";

export const GalaxyBackground = () => {
  const { safeIsDark } = useHydratedTheme();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Galaxy
        transparent={GALAXY_CONFIG.transparent}
        lightMode={!safeIsDark}
        starColors={safeIsDark ? GALAXY_DARK_STAR_COLORS : GALAXY_LIGHT_STAR_COLORS}
        opacity={safeIsDark ? GALAXY_CONFIG.darkOpacity : GALAXY_CONFIG.lightOpacity}
        density={GALAXY_CONFIG.density}
        glowIntensity={GALAXY_CONFIG.glowIntensity}
        starSize={GALAXY_CONFIG.starSize}
        twinkleIntensity={GALAXY_CONFIG.twinkleIntensity}
        starSpeed={GALAXY_CONFIG.starSpeed}
        speed={GALAXY_CONFIG.speed}
        rotationSpeed={GALAXY_CONFIG.rotationSpeed}
        layers={GALAXY_CONFIG.layers}
        mouseInteraction={GALAXY_CONFIG.mouseInteraction}
        mouseRepulsion={GALAXY_CONFIG.mouseRepulsion}
        repulsionStrength={GALAXY_CONFIG.repulsionStrength}
        clickWarp={GALAXY_CONFIG.clickWarp}
        intro={GALAXY_CONFIG.intro}
      />
    </div>
  );
};
