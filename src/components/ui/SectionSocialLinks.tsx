"use client";

import { SocialIcon } from "@/components/ui/SocialIcon";
import { SECTION_SOCIAL_LINKS } from "@/constants/socials";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

interface SectionSocialLinksProps {
  className?: string;
}

export const SectionSocialLinks = ({ className }: SectionSocialLinksProps) => {
  const { safeIsDark } = useHydratedTheme();

  return (
    <nav
      aria-label="Social and contact links"
      onClick={(event) => event.stopPropagation()}
      className={cn(
        "pointer-events-auto absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center justify-center gap-2.5 sm:gap-4 lg:bottom-4 lg:gap-5",
        className,
      )}
    >
      {SECTION_SOCIAL_LINKS.map((social) => (
        <a
          key={social.id}
          href={social.href}
          aria-label={social.label}
          title={social.label}
          target={social.external ? "_blank" : undefined}
          rel={social.external ? "noopener noreferrer" : undefined}
          className={cn(
            "group relative inline-flex h-8 w-8 items-center justify-center rounded-full opacity-65 transition-all duration-200 hover:scale-110 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-9 sm:w-9",
            safeIsDark
              ? "text-pink-100 hover:text-pink-400"
              : "text-zinc-700 hover:text-primary-dark",
          )}
        >
          <SocialIcon id={social.id} className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
          <span
            className={cn(
              "pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-medium opacity-0 shadow-xs transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100",
              safeIsDark
                ? "bg-pink-100 text-zinc-900"
                : "bg-zinc-900 text-white",
            )}
          >
            {social.label}
          </span>
        </a>
      ))}
    </nav>
  );
};
