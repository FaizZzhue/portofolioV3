import type { AboutActionLinks, AboutExperience, AboutFolderLinkId, AboutFolderLinkItem, ExperienceCategory } from "@/types/portfolio";

export const ABOUT_WORK_EXPERIENCES: readonly AboutExperience[] = [
  {
    id: "pt-pusri",
    index: "01",
    tabLabel: "01 · PT Pusri",
    organization: "PT Pupuk Sriwidjaja (Pusri)",
    duration: "Jan 04, 2027 – Mar 31, 2027 · Upcoming (Internship)",
    location: "Palembang, South Sumatra, Indonesia",
    summary: "Upcoming Software Engineering Internship focusing on enterprise web application development and internal digital transformation.",
    roles: [
      {
        title: "Software Engineering Intern (Upcoming)",
        period: "Jan 04, 2027 – Mar 31, 2027",
        highlights: [
          "Scheduled industrial internship at PT Pupuk Sriwidjaja Palembang (Pupuk Indonesia Group).",
          "Focus areas include full-stack web engineering, structured system integration, and production software delivery.",
        ],
      },
    ],
    tags: ["Upcoming", "Software Engineering", "Full-Stack", "Internship"],
    tone: "roseDark",
    images: [],
  },
  {
    id: "optik-raihan",
    index: "02",
    tabLabel: "02 · Optik Raihan",
    organization: "Optik Raihan",
    duration: "Sep 2026 – Nov 2026 · 3 mos (Internship · Hybrid)",
    location: "South Sumatra, Indonesia",
    summary: "Developed an end-to-end web-based sales and inventory management system.",
    roles: [
      {
        title: "Full-Stack Developer Intern",
        period: "Sep 2026 – Nov 2026 · 3 mos",
        highlights: [
          "Built the frontend with React, Vite, TypeScript, and Tailwind CSS, along with a REST API backend using Node.js and Express.js.",
          "Engineered product, category, supplier, purchasing, and stock movement tracking features using PostgreSQL and Prisma ORM.",
        ],
      },
    ],
    tags: ["React.js", "TypeScript", "Express.js", "PostgreSQL", "Prisma ORM"],
    tone: "darkPink",
    images: [],
  },
];

export const ABOUT_ORG_EXPERIENCES: readonly AboutExperience[] = [
  {
    id: "sema-umdp",
    index: "01",
    tabLabel: "01 · SEMA UMDP",
    organization: "Student Senate of Universitas Multi Data Palembang",
    duration: "1 yr 1 mo",
    location: "South Sumatra, Indonesia",
    roles: [
      {
        title: "Secretary",
        period: "Jul 2026 – Present · 6 mos",
        highlights: [
          "Led PKKMB 2026 as Chairperson (project planning, cross-functional team coordination, and operational execution).",
          "Managed ~50 outgoing letters and 7 incoming media partnership proposals, and developed Administrative Standard Operating Procedures (SOPs).",
          "Served as First Secretary for LKMM I (event administration, documentation, and official record-keeping).",
        ],
      },
      {
        title: "Internship of Human Resources Development Division",
        period: "Dec 2025 – Jun 2026 · 7 mos",
        highlights: [
          "Assisted with the Student Senate Guest Book program, Safari HMJ coordination, and Open Recruitment 2026/2027.",
          "Served as Secretary II for SPORTCOMPS (meeting minutes, documentation, and correspondence).",
        ],
      },
    ],
    tone: "dark",
    images: [],
  },
  {
    id: "himsi-umdp",
    index: "02",
    tabLabel: "02 · HIMSI UMDP",
    organization: "Information Systems Student Association (Universitas Multi Data Palembang)",
    duration: "1 yr 6 mos",
    location: "South Sumatra, Indonesia",
    roles: [
      {
        title: "Head of Information Technology Research and Development",
        period: "Jul 2026 – Present · 6 mos",
        highlights: [
          "Designed IT R&D work programs focused on technological innovation, digital upskilling, and student information dissemination.",
          "Led and coordinated a 4-member division to ensure all programs were executed on schedule.",
        ],
      },
      {
        title: "Field Secretary of Information Technology Research and Development",
        period: "Jul 2025 – Jun 2026 · 1 yr",
        highlights: [
          "Independently rebuilt and deployed the official HIMSI website and Open Recruitment portal.",
          "Set up the organization's Discord server from scratch (channel structure, RBAC, and community guidelines).",
          "Served as Event Coordinator for Kampung Sistem Informasi (KSI) (2-day, 1-night event) and Deputy Project Lead for a senior high school seminar & workshop in Palembang.",
        ],
      },
    ],
    links: [
      { label: "HIMSI Website", href: "https://himsiumdp.vercel.app/" },
      { label: "HIMSI Oprec Portal", href: "https://oprec-himsiumdp.vercel.app/" },
    ],
    tone: "softPink",
    images: [],
  },
  {
    id: "ukm-programming",
    index: "03",
    tabLabel: "03 · UKM Programming",
    organization: "Programming Student Activity Unit (Universitas Multi Data Palembang)",
    duration: "Jul 2026 – Present · 6 mos",
    location: "South Sumatra, Indonesia",
    roles: [
      {
        title: "Head of Human Resources Development",
        period: "Jul 2026 – Present · 6 mos",
        highlights: [
          "Established and led two strategic divisions: Cadre Development & Evaluation and Talent Development.",
        ],
      },
    ],
    tone: "white",
    images: [],
  },
  {
    id: "gdgoc-unsri",
    index: "04",
    tabLabel: "04 · GDGoC UNSRI",
    organization: "Google Developer Group on Campus: Universitas Sriwijaya",
    duration: "Dec 2025 – Oct 2026 · 11 mos",
    location: "South Sumatra, Indonesia",
    roles: [
      {
        title: "Member of Front End Development",
        period: "Dec 2025 – Oct 2026 · 11 mos",
        highlights: [
          "Learned Git/GitHub, JavaScript fundamentals, React, and Tailwind CSS while collaborating on team projects.",
          "Served as Public Relations for Build With AI (BWAI) and Project Officer for Redesign Challenge 2026.",
          "Awarded Best Midterm Project (\"Aura\") and Best Member of Curriculum Q3.",
        ],
      },
    ],
    tone: "roseDark",
    images: [],
  },
  {
    id: "kosma-umdp",
    index: "05",
    tabLabel: "05 · KOSMA UMDP",
    organization: "Student Social Community (Universitas Multi Data Palembang)",
    duration: "1 yr 10 mos",
    location: "Palembang, South Sumatra, Indonesia",
    roles: [
      {
        title: "Public Relations Coordinator",
        period: "Jul 2025 – Jun 2026 · 1 yr",
        highlights: [
          "Developed the external and internal PR roadmap and coordinated PR and on-ground event teams.",
          "Organized a bereavement fundraising initiative with MANCOM, conducted a venue survey at Taman Purbakala, and supervised animal shelter feeding activities.",
          "Handled cue card design, promotional assets, and video documentation editing for Peduli Pendidikan KOSMA x SENAT.",
        ],
      },
      {
        title: "Member of Multimedia Division",
        period: "Sep 2024 – Jul 2025 · 11 mos",
        highlights: [
          "Edited videos for grand meetings, gatherings, and holiday Instagram Stories.",
          "Served as PR Coordinator for the community service program on Salah Nama Island (including documentation and donation captions).",
        ],
      },
    ],
    tone: "dark",
    images: [],
  },
];

export const ABOUT_EXPERIENCE_CATEGORIES: readonly { id: ExperienceCategory; label: string; items: readonly AboutExperience[] }[] = [
  { id: "work", label: "Work", items: ABOUT_WORK_EXPERIENCES },
  { id: "organizations", label: "Organizations", items: ABOUT_ORG_EXPERIENCES },
];

export const ABOUT_LINKS: AboutActionLinks = {
  cvPath: "/CV%20FAIZ.pdf",
  githubUrl: "https://github.com/FaizZzhue",
  linkedinUrl: "https://www.linkedin.com/in/afaizyr/",
};

export const ABOUT_PREVIEW_IMAGES: Record<AboutFolderLinkId, string | null> = {
  cv: null,
  github: null,
  linkedin: null,
};

export const ABOUT_FOLDER_LINK_ITEMS: readonly AboutFolderLinkItem[] = [
  {
    id: "cv",
    label: "CV",
    image: ABOUT_PREVIEW_IMAGES.cv ?? undefined,
    href: ABOUT_LINKS.cvPath,
    download: true,
  },
  {
    id: "github",
    label: "GitHub",
    image: ABOUT_PREVIEW_IMAGES.github ?? undefined,
    href: ABOUT_LINKS.githubUrl,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    image: ABOUT_PREVIEW_IMAGES.linkedin ?? undefined,
    href: ABOUT_LINKS.linkedinUrl,
    external: true,
  },
];
