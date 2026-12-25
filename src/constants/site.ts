export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://afaizyr.vercel.app";

export const SITE_SEO = {
  title: "A Faiz Yudha R",
  description:
    "Official portfolio of afaizyr (Achmad Faiz Yudha Ramadhan) — Full-Stack & Frontend Web Developer specializing in Next.js, React, TypeScript, Tailwind CSS, and modern web applications.",
  keywords: [
    "afaizyr",
    "Achmad Faiz Yudha Ramadhan",
    "Faiz Yudha Ramadhan",
    "afaizyr portfolio",
    "Frontend Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Web Developer Indonesia",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Web Development",
  ],
} as const;
