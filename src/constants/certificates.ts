import type { CertificateCategory, CertificateItem } from "@/types/portfolio";

export const CERTIFICATE_CATEGORIES: readonly CertificateCategory[] = [
  "All",
  "Lomba",
  "Kegiatan",
  "Sertifikasi",
];

export const CERTIFICATES: readonly CertificateItem[] = [
  {
    id: "cert-best-midterm-aura",
    title: "Best Midterm Project — Aura",
    issuer: "Universitas Multi Data Palembang",
    category: "Lomba",
    year: "2025",
    description:
      "Awarded Best Midterm Project for crafting Aura, an interactive mood-based music discovery web app built with React, TypeScript, and Framer Motion.",
    gradient: "linear-gradient(135deg, #181216 0%, #2e1222 58%, #140f13 100%)",
  },
  {
    id: "cert-redesign-challenge",
    title: "UI/UX & Web Redesign Challenge",
    issuer: "HIMSI UMDP",
    category: "Lomba",
    year: "2026",
    description:
      "Recognized for product design craftsmanship, responsive layout engineering, and front-end prototyping during the annual student redesign competition.",
    gradient: "linear-gradient(135deg, #171116 0%, #2a1322 56%, #130e13 100%)",
  },
  {
    id: "cert-bwai-2026",
    title: "Build With AI — Core Organizing Team",
    issuer: "GDG on Campus UNSRI",
    category: "Kegiatan",
    year: "2026",
    description:
      "Appreciation certificate for serving as Public Relations & Event Crew in delivering hands-on Gemini & AI engineering workshops.",
    gradient: "linear-gradient(135deg, #191216 0%, #2c1220 55%, #140f14 100%)",
  },
  {
    id: "cert-pkkmb-chairman",
    title: "Chairman of PKKMB 2026",
    issuer: "Senat Mahasiswa UMDP",
    category: "Kegiatan",
    year: "2026",
    description:
      "Official certificate of leadership for chairing the 2026 campus freshman orientation program across all faculties and student bodies.",
    gradient: "linear-gradient(135deg, #1a1118 0%, #311324 54%, #150f14 100%)",
  },
  {
    id: "cert-fullstack-web",
    title: "Full-Stack TypeScript & Next.js Engineering",
    issuer: "Self-Paced & Industry Track",
    category: "Sertifikasi",
    year: "2026",
    description:
      "Competency certification covering React App Router, RESTful API architecture, PostgreSQL relational modeling, and Prisma ORM best practices.",
    gradient: "linear-gradient(135deg, #161115 0%, #29121f 58%, #120e12 100%)",
  },
  {
    id: "cert-lkmm-2026",
    title: "Latihan Keterampilan Manajemen Mahasiswa (LKMM I)",
    issuer: "Universitas Multi Data Palembang",
    category: "Sertifikasi",
    year: "2026",
    description:
      "Certified completion of Level I Student Management Skills Training focusing on organizational leadership, SOP structuring, and conflict resolution.",
    gradient: "linear-gradient(135deg, #181117 0%, #2d1323 56%, #130e13 100%)",
  },
];
