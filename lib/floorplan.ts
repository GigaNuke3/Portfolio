// The exhibition's plan: a 4×2 building walked as a snake — rooms I–IV along the top,
// V–VII back underneath — so each room shares a doorway with the next.
export const PLAN_COLS = 4;

export function roomCell(index: number): { col: number; row: number } {
  return index < PLAN_COLS
    ? { col: index, row: 0 }
    : { col: 2 * PLAN_COLS - 1 - index, row: 1 };
}
