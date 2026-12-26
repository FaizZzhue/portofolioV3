import type { MorphTransition } from "@/components/ui/MorphSlider";
import type { ShuffleDirection } from "@/components/ui/Shuffle";
import type { DriftTopicCard } from "@/types/about-bento";

export const ABOUT_SHUFFLE_DIRECTIONS: readonly ShuffleDirection[] = ["up", "right", "down", "left"];

export const ABOUT_SLIDE_TRANSITIONS: readonly MorphTransition[] = [
  "melt",
  "ripple",
  "shear",
  "swirl",
  "melt",
  "ripple",
  "swirl",
];

export const ABOUT_SOFT_SKILLS: readonly string[] = [
  "Leadership",
  "Cross Functional Collaboration",
  "Project Management",
  "Administrative & SOP Structuring",
  "Problem Solving",
  "Communication & PR",
  "Adaptability",
];

export const ABOUT_MORPH_TOPICS: readonly DriftTopicCard[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    shortSummary:
      "Architecting accessible, high performance user interfaces with type safe component systems, predictable state management, and fluid motion choreography.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion"],
    icon: "frontend",
    palette: { light: ["#ffffff", "#fbcfe8", "#f472b6"], dark: ["#09090b", "#2a0a1b", "#831843"] },
  },
  {
    id: "backend",
    title: "Backend Engineering",
    shortSummary:
      "Designing resilient server side services with clean middleware pipelines, strict input validation, structured error handling, and role based access control.",
    stack: ["Node.js", "Express.js", "FastAPI"],
    icon: "backend",
    palette: { light: ["#fce7f3", "#ffffff", "#f9a8d4"], dark: ["#09090b", "#4a0f2e", "#14060e"] },
  },
  {
    id: "restapi",
    title: "API Design & Integration",
    shortSummary:
      "Building stateless RESTful APIs with consistent resource contracts, JWT authentication flows, and seamless client server data synchronization.",
    stack: ["REST API", "JWT", "Postman / JSON"],
    icon: "api",
    palette: { light: ["#ffffff", "#f9a8d4", "#f472b6"], dark: ["#14060e", "#2a0a1b", "#831843"] },
  },
  {
    id: "database",
    title: "Data & Persistence",
    shortSummary:
      "Modeling normalized relational schemas and NoSQL collections with indexed querying, transactional integrity, and type safe ORM workflows.",
    stack: ["PostgreSQL", "Prisma ORM", "MySQL", "Supabase", "MongoDB"],
    icon: "database",
    palette: { light: ["#fce7f3", "#fbcfe8", "#f472b6"], dark: ["#09090b", "#14060e", "#4a0f2e"] },
  },
  {
    id: "monolith",
    title: "Monolith Architecture",
    shortSummary:
      "Delivering cohesive modular monoliths within a unified codebase minimizing deployment overhead while maintaining clear domain boundaries.",
    stack: ["Next.js", "Prisma ORM", "Docker", "Git"],
    icon: "monolith",
    palette: { light: ["#ffffff", "#fce7f3", "#f9a8d4"], dark: ["#09090b", "#2a0a1b", "#4a0f2e"] },
  },
  {
    id: "decoupled",
    title: "Decoupled Systems",
    shortSummary:
      "Separating presentation and service layers via versioned API contracts to enable independent scaling, targeted optimization, and clean team ownership.",
    stack: ["React", "Express.js", "Docker", "GitHub"],
    icon: "decoupled",
    palette: { light: ["#fbcfe8", "#ffffff", "#f472b6"], dark: ["#14060e", "#4a0f2e", "#831843"] },
  },
  {
    id: "devops",
    title: "DevOps & Workflow",
    shortSummary:
      "Standardizing reproducible local environments, containerized builds, and incremental version control practices for reliable delivery.",
    stack: ["Docker", "Git", "GitHub", "VS Code"],
    icon: "devops",
    palette: { light: ["#ffffff", "#f9a8d4", "#fce7f3"], dark: ["#09090b", "#2a0a1b", "#831843"] },
  },
];
