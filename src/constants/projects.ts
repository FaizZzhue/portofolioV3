import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "portofolio-v3",
    title: "afaizyr Portfolio V3",
    category: "Personal Brand & SEO",
    year: "2026",
    summary:
      "Portofolio pribadi berbasis Next.js App Router & TypeScript dengan intro Holo Card, tema putih-pink khas afaizyr, dan optimasi SEO (Metadata API, Open Graph, Sitemap, JSON-LD).",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
    repoUrl: "https://github.com/FaizZzhue/portofolioV3",
  },
  {
    id: "fullstack-web-platform",
    title: "Modular Web Dashboard",
    category: "Full-Stack Web App",
    year: "2026",
    summary:
      "Aplikasi dashboard full-stack dengan pemisahan kontrak API yang ketat, manajemen data terstruktur, dan antarmuka komponen reusable.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
  },
  {
    id: "interactive-landing",
    title: "Interactive Product Showcase",
    category: "Frontend Engineering",
    year: "2025",
    summary:
      "Landing page interaktif dengan mikro-interaksi halus, tipografi bersih, dan performa rendering tinggi untuk konversi produk digital.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
];
