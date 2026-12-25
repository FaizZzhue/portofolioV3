"use client";

import Image from "next/image";
import { HoloFoilLayers } from "@/components/ui/HoloFoilLayers";
import { useCardTilt } from "@/hooks/useCardTilt";
import { cn } from "@/lib/utils";

interface HoloCardProps {
  handle: string;
  fullName: string;
  role: string;
  portraitPath: string;
  shimmerActive?: boolean;
  className?: string;
}

export const HoloCard = ({ handle, fullName, role, portraitPath, shimmerActive = false, className }: HoloCardProps) => {
  const { tilt, handlePointerMove, handlePointerLeave } = useCardTilt();

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1000px" }}
      className={cn("select-none", className)}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 180ms ease-out",
        }}
        className="relative flex h-[410px] w-[285px] flex-col justify-between overflow-hidden rounded-3xl border border-primary/35 bg-card p-5 shadow-2xl shadow-primary/20 sm:h-[440px] sm:w-[308px]"
      >
        <HoloFoilLayers tilt={tilt} shimmerActive={shimmerActive} />

        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full border border-primary/25 bg-surface px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-dark dark:bg-surface-alt dark:text-primary">
            @{handle}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
            ID · 03
          </span>
        </div>

        <div className="relative z-10 my-3 flex-1 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-b from-surface via-surface-alt/70 to-primary/15">
          <Image
            src={portraitPath}
            alt={`Foto profil ${fullName} (${handle})`}
            fill
            priority
            sizes="280px"
            className="scale-105 object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-primary-dark/25 to-transparent"
          />
        </div>

        <div className="relative z-10 space-y-0.5 border-t border-border pt-3 text-center">
          <p className="text-sm font-extrabold tracking-tight text-text">{fullName}</p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-dark dark:text-primary">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
};
