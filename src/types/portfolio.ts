export type NavSectionId =
  | "about"
  | "experience"
  | "activities"
  | "projects"
  | "certificates"
  | "contact";

export type RadialNavId = "hero" | NavSectionId;

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface RadialNavItem {
  readonly id: RadialNavId;
  readonly label: string;
  readonly angleDeg: number;
  readonly lightClass: string;
  readonly darkClass: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export type SocialIconId = "linkedin" | "instagram" | "github" | "email" | "whatsapp";

export interface WatermarkSocialLink {
  readonly id: SocialIconId;
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

export interface ProjectShowcaseSlide {
  readonly title: string;
  readonly subtitle: string;
  readonly background: string;
  readonly color: string;
  readonly accent: string;
  readonly image?: string;
}

export interface ProjectCanvasPosition {
  readonly xPct: number;
  readonly yPct: number;
  readonly rotate: number;
  readonly scale?: number;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly tagline: string;
  readonly category: string;
  readonly year: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly thumbnail?: string;
  readonly fallbackGradient: string;
  readonly repoUrl?: string;
  readonly liveUrl?: string;
  readonly canvasPos: ProjectCanvasPosition;
  readonly slides: readonly ProjectShowcaseSlide[];
}

export interface ProjectFloatingTech {
  readonly name: string;
  readonly xPct: number;
  readonly yPct: number;
  readonly floatDelay: number;
}

export type ExperienceCardTone = "darkPink" | "dark" | "softPink" | "white" | "roseDark";
export type ExperienceCategory = "work" | "organizations";

export interface ExperienceToneStyle {
  readonly surface: string;
  readonly title: string;
  readonly body: string;
  readonly meta: string;
  readonly dot: string;
  readonly tagBg: string;
  readonly previewBg: string;
  readonly border: string;
}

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

export type AboutFolderLinkId = "cv" | "github" | "linkedin";

export interface AboutFolderLinkItem {
  readonly id: AboutFolderLinkId;
  readonly label: string;
  readonly image?: string;
  readonly href: string;
  readonly download?: boolean;
  readonly external?: boolean;
}

export interface AboutActionLinks {
  readonly cvPath: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
}

export interface CvEntry {
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly bullets: readonly string[];
}

export interface CvSkillGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface CvDocumentData {
  readonly fullName: string;
  readonly location: string;
  readonly phone: string;
  readonly email: string;
  readonly handle: string;
  readonly summary: string;
  readonly workAndProjects: readonly CvEntry[];
  readonly organizations: readonly CvEntry[];
  readonly skills: readonly CvSkillGroup[];
  readonly education: {
    readonly degree: string;
    readonly institution: string;
    readonly period: string;
  };
  readonly awards: readonly string[];
}

export interface ActivityItem {
  readonly id: string;
  readonly title: string;
  readonly role: string;
  readonly organizer: string;
  readonly year: string;
  readonly summary: string;
  readonly height: number;
  readonly image?: string;
  readonly gradient: string;
  readonly accent: string;
}

export type CertificateCategory = "All" | "Lomba" | "Kegiatan" | "Sertifikasi";

export interface CertificateItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly category: Exclude<CertificateCategory, "All">;
  readonly year: string;
  readonly description: string;
  readonly image?: string;
  readonly credentialUrl?: string;
  readonly gradient: string;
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
