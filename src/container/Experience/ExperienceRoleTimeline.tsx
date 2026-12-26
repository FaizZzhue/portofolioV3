"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";
import type { AboutExperience, ExperienceToneStyle } from "@/types/portfolio";

interface ExperienceRoleTimelineProps {
  experience: AboutExperience;
  tone: ExperienceToneStyle;
}

export const ExperienceRoleTimeline = ({ experience, tone }: ExperienceRoleTimelineProps) => {
  const prefersReducedMotion = useReducedMotion();
  const hasMultipleRoles = experience.roles.length > 1;

  return (
    <div className="flex flex-col items-start gap-4 lg:col-span-7">
      <div className={cn("inline-flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]", tone.meta)}>
        <span className={cn("h-1.5 w-1.5 rounded-[1px]", tone.dot)} aria-hidden="true" />
        <span>{experience.duration}</span>
        <span aria-hidden="true">·</span>
        <span>{experience.location}</span>
      </div>

      <h3 className={cn("text-xl font-extrabold leading-snug tracking-tight sm:text-2xl", tone.title)}>
        {experience.organization}
      </h3>

      {experience.summary && (
        <p className={cn("text-sm leading-relaxed sm:text-[15px]", tone.body)}>{experience.summary}</p>
      )}

      <div className={cn("w-full space-y-4", hasMultipleRoles && "relative pl-4 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-current/25")}>
        {experience.roles.map((role, roleIdx) => (
          <motion.div
            key={role.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: prefersReducedMotion ? 0 : 0.05 + roleIdx * 0.06, ease: SMOOTH_EASE }}
            className="relative space-y-1.5"
          >
            {hasMultipleRoles && (
              <span aria-hidden="true" className={cn("absolute top-1.5 -left-4 h-2.5 w-2.5 rounded-full ring-2 ring-current/20", tone.dot)} />
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h4 className={cn("text-sm font-bold sm:text-[15px]", tone.title)}>{role.title}</h4>
              <span className={cn("font-mono text-[10px] font-semibold uppercase tracking-wider", tone.meta)}>
                {role.period}
              </span>
            </div>
            <ul className={cn("space-y-1 text-xs leading-relaxed sm:text-[13px]", tone.body)}>
              {role.highlights.map((point, pointIdx) => (
                <motion.li
                  key={point}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: prefersReducedMotion ? 0 : 0.08 + roleIdx * 0.06 + pointIdx * 0.04, ease: SMOOTH_EASE }}
                  className="flex items-start gap-2"
                >
                  <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full opacity-80", tone.dot)} aria-hidden="true" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {experience.tags && experience.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {experience.tags.map((tag) => (
            <span key={tag} className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold", tone.tagBg)}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {experience.links && experience.links.length > 0 && (
        <div className="flex flex-wrap gap-3 pt-1">
          {experience.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition-opacity hover:opacity-80", tone.tagBg)}
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
