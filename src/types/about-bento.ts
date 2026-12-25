export type DriftTopicIcon =
  | "frontend"
  | "backend"
  | "api"
  | "database"
  | "monolith"
  | "decoupled"
  | "devops";

export interface MorphSlidePalette {
  readonly light: readonly [string, string, string];
  readonly dark: readonly [string, string, string];
}

export interface DriftTopicCard {
  readonly id: string;
  readonly title: string;
  readonly shortSummary: string;
  readonly stack: readonly string[];
  readonly icon: DriftTopicIcon;
  readonly palette: MorphSlidePalette;
}
