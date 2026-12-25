export type IntroPhase =
  | "meteor"
  | "falling"
  | "idle"
  | "transitioning"
  | "done";

export interface CardTiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}
