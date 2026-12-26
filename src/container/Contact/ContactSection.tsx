import { ArrowUpRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionSocialLinks } from "@/components/ui/SectionSocialLinks";
import { SectionWatermark } from "@/components/ui/SectionWatermark";
import { PROFILE } from "@/constants/profile";
import { cn } from "@/lib/utils";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-border bg-transparent pt-20 pb-28 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-primary/20 bg-surface p-8 sm:p-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="space-y-4 md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
              >
                Mari berdiskusi atau berkolaborasi
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-text-muted">
                Terbuka untuk diskusi proyek web, kolaborasi produk digital,
                maupun peluang kerja sama dengan {PROFILE.fullName} (
                {PROFILE.handle}).
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={cn(buttonVariants({ variant: "dark", size: "lg" }))}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="space-y-3 md:col-span-5">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 transition-colors hover:border-primary"
                >
                  <div>
                    <p className="text-sm font-bold text-text">{social.label}</p>
                    <p className="text-xs text-text-muted">{social.handle}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-primary-dark"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SectionSocialLinks />
      <SectionWatermark />
    </section>
  );
}
