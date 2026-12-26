import type { FigureKind } from "./colors";

export const GOOSE_HELMET_KINDS = [
  "round",
  "dome",
  "drop",
] as const satisfies readonly FigureKind[];
export type GooseHelmetKind = (typeof GOOSE_HELMET_KINDS)[number];

export function isGooseHelmetKind(kind: FigureKind): kind is GooseHelmetKind {
  return GOOSE_HELMET_KINDS.some((candidate) => candidate === kind);
}

// Fit the same rigid shell around each silhouette without flattening its depth.
export const GOOSE_HELMET_FIT: Record<
  GooseHelmetKind,
  {
    width: number;
    height: number;
    depth: number;
    offsetY: number;
    taper: number;
    crownLift: number;
  }
> = {
  round: { width: 1, height: 1, depth: 1, offsetY: 0, taper: 0, crownLift: 0 },
  dome: {
    width: 0.9,
    height: 0.9,
    depth: 0.94,
    offsetY: 0,
    taper: 0,
    crownLift: 10,
  },
  drop: {
    width: 0.84,
    height: 0.94,
    depth: 0.86,
    offsetY: -5,
    taper: 0.22,
    crownLift: 9,
  },
};
