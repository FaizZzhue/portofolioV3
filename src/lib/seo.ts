import { PROFILE } from "@/constants/profile";
import { SITE_SEO, SITE_URL } from "@/constants/site";

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    alternateName: PROFILE.handle,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.avatarPath ?? PROFILE.logoPath}`,
    jobTitle: PROFILE.role,
    description: SITE_SEO.description,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    sameAs: PROFILE.socials.map((social) => social.href),
    knowsAbout: [...SITE_SEO.knowsAbout],
  };
}
