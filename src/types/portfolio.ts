export type NavSectionId = "about" | "experience" | "projects" | "contact";

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface SkillGroup {
  category: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export type ExperienceCardTone = "darkPink" | "dark" | "softPink" | "white" | "roseDark";
export type ExperienceCategory = "work" | "organizations";

export interface ExperienceRole {
  readonly title: string;
  readonly period: string;
  readonly highlights: readonly string[];
}

export interface ExperienceLink {
  readonly label: string;
  readonly href: string;
}

export interface AboutExperience {
  readonly id: string;
  readonly index: string;
  readonly tabLabel: string;
  readonly organization: string;
  readonly duration: string;
  readonly location: string;
  readonly summary?: string;
  readonly roles: readonly ExperienceRole[];
  readonly tags?: readonly string[];
  readonly links?: readonly ExperienceLink[];
  readonly tone: ExperienceCardTone;
  readonly images: readonly string[];
}

export interface AboutActionLinks {
  readonly cvPath: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
}

export interface ProfileData {
  handle: string;
  fullName: string;
  role: string;
  headline: string;
  briefBackground: string;
  aboutParagraphs: string[];
  location: string;
  availability: string;
  logoPath: string;
  avatarPath: string | null;
  email: string;
  socials: SocialLink[];
}
