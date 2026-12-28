import type { Pattern } from "./patterns";

export type SolvedCell = "hidden" | "safe" | "mine" | "open" | number;

/**
 * Finds what the clues prove, by trying every mine layout.
 * Hidden cells just outside the picture count as unknown, so a result never depends on them.
 */
export function solvePattern({ rows, walls = [] }: Pattern): SolvedCell[][] {
  const height = rows.length;
  const width = rows[0].length;

  // Outside the picture, a cell looks like the closest cell of the border.
  const charAt = (row: number, col: number) => {
    if (col < 0 && walls.includes("left")) return "_";
    if (col >= width && walls.includes("right")) return "_";
    const char =
      rows[Math.min(Math.max(row, 0), height - 1)][Math.min(Math.max(col, 0), width - 1)];
    const isOutside = row < 0 || row >= height || col < 0 || col >= width;
    return isOutside && char !== "#" ? "_" : char;
  };

  const unknown: string[] = [];
  const clues: { cells: number[]; mines: number }[] = [];

  rows.forEach((line, row) =>
    [...line].forEach((char, col) => {
      if (!/\d/.test(char)) return;
      const clue = { cells: [] as number[], mines: Number(char) };
      for (let r = row - 1; r <= row + 1; r++) {
        for (let c = col - 1; c <= col + 1; c++) {
          const neighbor = charAt(r, c);
          if (neighbor === "F") clue.mines--;
          if (neighbor !== "#") continue;
          const key = `${r},${c}`;
          if (!unknown.includes(key)) unknown.push(key);
          clue.cells.push(unknown.indexOf(key));
        }
      }
      clues.push(clue);
    }),
  );

  const layouts: number[] = [];
  for (let layout = 0; layout < 2 ** unknown.length; layout++) {
    const fits = clues.every(
      ({ cells, mines }) => cells.filter((cell) => layout & (1 << cell)).length === mines,
    );
    if (fits) layouts.push(layout);
  }
  if (layouts.length === 0) throw new Error(`Impossible pattern: ${rows.join("/")}`);

  return rows.map((line, row) =>
    [...line].map((char, col) => {
      if (char === "_") return "open";
      if (char === "F") return "mine";
      if (char !== "#") return Number(char);
      const index = unknown.indexOf(`${row},${col}`);
      if (index === -1) return "hidden";
      const count = layouts.filter((layout) => layout & (1 << index)).length;
      return count === 0 ? "safe" : count === layouts.length ? "mine" : "hidden";
    }),
  );
}
