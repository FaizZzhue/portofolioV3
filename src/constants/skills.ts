import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: "Frontend & UI",
    summary: "Antarmuka responsif, aksesibel, dan teroptimasi SEO.",
    items: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "HTML & CSS",
    ],
  },
  {
    category: "Backend & Data",
    summary: "API terstruktur, autentikasi aman, dan pemodelan data relasional.",
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "Supabase",
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "SQL",
    ],
  },
  {
    category: "Engineering & Delivery",
    summary: "Kualitas kode, arsitektur modular, dan deployment web modern.",
    items: [
      "Technical SEO",
      "Core Web Vitals",
      "Git & GitHub",
      "ESLint & Type Safety",
      "Responsive Design",
      "Vercel",
    ],
  },
];
