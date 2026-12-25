import type { ProfileData } from "@/types/portfolio";

export const ABOUT_INTRO_LINES = [
  "Hello, I'm a Front-end Developer",
  "I mean Full-Stack Web Developer",
] as const;

export const PROFILE: ProfileData = {
  handle: "afaizyr",
  fullName: "Achmad Faiz Yudha Ramadhan",
  role: "Full-Stack & Frontend Web Developer",
  headline: "Building fast, clean, and expressive web experiences.",
  briefBackground:
    "Hi, I'm Achmad Faiz Yudha Ramadhan (afaizyr) — a web developer focused on React, Next.js, TypeScript, and modern UI engineering. I craft clean interfaces, resilient full-stack architectures, and responsive digital products.",
  aboutParagraphs: [
    "Saya Achmad Faiz Yudha Ramadhan, dikenal secara online sebagai afaizyr. Fokus utama saya adalah merancang dan membangun aplikasi web modern yang cepat, terstruktur rapi, dan nyaman digunakan di berbagai perangkat.",
    "Dalam pengembangan sehari-hari, saya banyak bekerja dengan ekosistem TypeScript, React, Next.js App Router, Tailwind CSS, serta layanan backend Node.js, Express, Supabase, PostgreSQL, dan Prisma ORM.",
  ],
  location: "Palembang, Indonesia",
  availability: "Open for Internship & Collaboration",
  logoPath: "/logo.png",
  avatarPath: "/images/hero-profile.png",
  email: "hello@afaizyr.dev",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/FaizZzhue",
      handle: "@FaizZzhue",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/afaizyr",
      handle: "in/afaizyr",
    },
    {
      label: "Instagram",
      href: "https://instagram.com/afaizyr",
      handle: "@afaizyr",
    },
  ],
};
