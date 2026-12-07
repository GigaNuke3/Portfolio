// The red pixel sprite from the entrance fresco, reaching left toward Adam with its legs trailing.
// X = body, E = eye, . = empty. One grid feeds the favicon, the floor-plan marker, the 404 and the share card.
export const SPRITE = [
  "...XXXXX...",
  "..XXXXXXX..",
  "XXXEXXXEXX.",
  "XXXXXXXXXXX",
  "..XXXXXXXXX",
  "..XX.XX.XX.",
  "...XX.XX.XX",
  "....X..X..X",
] as const;

export type SpriteRect = { x: number; y: number; eye: boolean };

export function spriteRects(grid: readonly string[]): SpriteRect[] {
  return grid.flatMap((row, y) =>
    [...row].flatMap((cell, x) => (cell === "." ? [] : [{ x, y, eye: cell === "E" }])),
  );
}
