import type { ActivityItem } from "@/types/portfolio";

export const ACTIVITIES: readonly ActivityItem[] = [
  {
    id: "dive-into-si",
    title: "Dive Into SI",
    role: "Project Officer",
    organizer: "HIMSI UMDP",
    year: "2025",
    summary:
      "Led planning, cross-division execution, and student engagement for the flagship Information Systems welcoming & tech exploration program.",
    height: 340,
    gradient: "linear-gradient(145deg, #2d0b22 0%, #9d174d 55%, #160a14 100%)",
    accent: "#f472b6",
  },
  {
    id: "lkmm-1-2026",
    title: "LKMM I 2026",
    role: "Participant",
    organizer: "Universitas Multi Data Palembang",
    year: "2026",
    summary:
      "Completed foundational student leadership and management training focused on organizational governance, communication, and strategic teamwork.",
    height: 270,
    gradient: "linear-gradient(145deg, #1b0a17 0%, #be185d 52%, #130912 100%)",
    accent: "#fbcfe8",
  },
  {
    id: "build-with-ai",
    title: "Build With AI (BWAI)",
    role: "PR & Event Crew",
    organizer: "GDGoC UNSRI",
    year: "2026",
    summary:
      "Managed public relations, community outreach, and technical workshop operations for Google Developer Groups on Campus Build With AI.",
    height: 380,
    gradient: "linear-gradient(145deg, #260d1f 0%, #db2777 50%, #140b15 100%)",
    accent: "#f9a8d4",
  },
  {
    id: "pkkmb-2026",
    title: "PKKMB 2026",
    role: "Chairman",
    organizer: "SEMA UMDP",
    year: "2026",
    summary:
      "Chaired the campus-wide freshman orientation program, coordinating committees, rundown logistics, and university stakeholder alignment.",
    height: 310,
    gradient: "linear-gradient(145deg, #320e26 0%, #ec4899 48%, #180c15 100%)",
    accent: "#fce7f3",
  },
  {
    id: "redesign-challenge-2026",
    title: "Redesign Challenge 2026",
    role: "Lead Coordinator",
    organizer: "HIMSI UMDP · Litbang IT",
    year: "2026",
    summary:
      "Initiated and coordinated a UI/UX & front-end redesign challenge to sharpen product thinking and modern web craftsmanship among IT students.",
    height: 360,
    gradient: "linear-gradient(145deg, #1f0a19 0%, #831843 54%, #120911 100%)",
    accent: "#f472b6",
  },
  {
    id: "pmo-2026",
    title: "Pelatihan Manajemen Organisasi",
    role: "Secretary",
    organizer: "SEMA UMDP · Kabinet Padu Berdaya",
    year: "2026",
    summary:
      "Co-organized student organization management training covering correspondence SOPs, cross-organization workflows, and quarterly reviews.",
    height: 290,
    gradient: "linear-gradient(145deg, #2a0c20 0%, #be185d 50%, #150b14 100%)",
    accent: "#fbcfe8",
  },
];

export const ACTIVITY_LEFT_LANE_META = [
  { offsetClass: "translate-x-2", rotate: -3.5, parallax: [-24, 34] },
  { offsetClass: "-translate-x-3", rotate: 2.8, parallax: [-30, 38] },
  { offsetClass: "translate-x-4", rotate: -2.6, parallax: [-22, 30] },
] as const;

export const ACTIVITY_RIGHT_LANE_META = [
  { offsetClass: "-translate-x-2", rotate: 3.4, parallax: [26, -34] },
  { offsetClass: "translate-x-3", rotate: -3.2, parallax: [32, -38] },
  { offsetClass: "-translate-x-3", rotate: 2.5, parallax: [24, -28] },
] as const;

export const ACTIVITY_MOBILE_ROTATIONS = [-2.2, 2.0, -1.6, 2.2, -1.8, 1.6] as const;

export const ACTIVITY_LIGHT_BEAMS = [
  { leftPct: 6, height: 150, duration: 5.4, delay: 0.2, opacity: 0.45 },
  { leftPct: 14, height: 210, duration: 6.8, delay: 1.5, opacity: 0.6 },
  { leftPct: 22, height: 130, duration: 4.9, delay: 0.7, opacity: 0.4 },
  { leftPct: 31, height: 190, duration: 7.2, delay: 2.1, opacity: 0.5 },
  { leftPct: 39, height: 160, duration: 5.8, delay: 0.4, opacity: 0.35 },
  { leftPct: 48, height: 230, duration: 6.4, delay: 1.9, opacity: 0.55 },
  { leftPct: 56, height: 140, duration: 5.1, delay: 0.9, opacity: 0.45 },
  { leftPct: 64, height: 200, duration: 6.9, delay: 2.6, opacity: 0.55 },
  { leftPct: 73, height: 155, duration: 5.6, delay: 1.1, opacity: 0.4 },
  { leftPct: 82, height: 220, duration: 7.4, delay: 0.5, opacity: 0.6 },
  { leftPct: 90, height: 145, duration: 5.2, delay: 2.2, opacity: 0.45 },
  { leftPct: 96, height: 175, duration: 6.1, delay: 1.4, opacity: 0.38 },
] as const;
