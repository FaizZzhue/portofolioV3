import Image from "next/image";
import { PROFILE } from "@/constants/profile";
import { cn } from "@/lib/utils";

interface SectionWatermarkProps {
  className?: string;
}

export const SectionWatermark = ({ className }: SectionWatermarkProps) => (
  <div
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute bottom-20 left-6 z-[1] flex select-none items-center gap-2.5 opacity-50 dark:opacity-55",
      className,
    )}
  >
    <Image
      src={PROFILE.logoPath}
      alt=""
      width={40}
      height={40}
      className="h-auto w-8 object-contain grayscale brightness-75 sm:w-10 dark:grayscale-0 dark:brightness-125"
    />
    <div className="flex flex-col text-[11px] leading-tight tracking-wide text-primary-dark dark:text-pink-100">
      <span className="font-semibold">@2026 Afaizyr</span>
      <span className="text-text/75 dark:text-pink-200/80">All rights reserved</span>
    </div>
  </div>
);
