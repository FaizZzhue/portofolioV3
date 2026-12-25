export type TechLogoId =
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "nodejs"
  | "javascript"
  | "framer"
  | "prisma";

export interface HeroTechItem {
  readonly id: TechLogoId;
  readonly label: string;
  readonly positionClass: string;
  readonly sizeClass: string;
  readonly initialRotate: number;
  readonly scatterFrom: { readonly x: number; readonly y: number };
  readonly driftX: readonly number[];
  readonly driftY: readonly number[];
  readonly rotateKeys: readonly number[];
  readonly duration: number;
}
