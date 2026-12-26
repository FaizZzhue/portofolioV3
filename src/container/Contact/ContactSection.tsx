"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { DecryptedText } from "@/components/ui/DecryptedText";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { PROFILE } from "@/constants/profile";
import { ContactForm } from "@/container/Contact/ContactForm";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const { safeIsDark } = useHydratedTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 overflow-x-clip border-t border-border bg-transparent px-4 pt-20 pb-28 sm:px-6 md:py-28 lg:px-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-primary-dark dark:text-primary">
              Contact
            </p>
            <DecryptedText
              id="contact-heading"
              text="Let's build something together"
              as="h2"
              className="text-3xl font-extrabold leading-tight tracking-tight text-text sm:text-4xl"
            />
            <p className="max-w-md text-sm leading-relaxed text-text-muted sm:text-base">
              Open for web engineering projects, product collaborations, and internship opportunities with{" "}
              <span className="font-semibold text-text">{PROFILE.fullName}</span> ({PROFILE.handle}).
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Open for Collaboration &amp; Internship</span>
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${PROFILE.email}`}
              className={cn(
                "group inline-flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors sm:w-auto sm:min-w-[280px]",
                safeIsDark
                  ? "border-pink-400/25 bg-[#140a11]/70 text-pink-50 hover:border-pink-400/60"
                  : "border-primary/20 bg-white/80 text-text hover:border-primary/50",
              )}
            >
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                <Mail className="h-4 w-4 text-primary-dark dark:text-primary" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-text-muted transition-colors group-hover:text-primary-dark dark:group-hover:text-primary">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    safeIsDark
                      ? "border-pink-400/20 bg-[#140a11]/60 text-pink-100 hover:border-pink-400 hover:text-pink-300"
                      : "border-primary/20 bg-white/75 text-text hover:border-primary hover:text-primary-dark",
                  )}
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>

      <SectionSocialLinks />
      <SectionWatermark />
    </section>
  );
}
