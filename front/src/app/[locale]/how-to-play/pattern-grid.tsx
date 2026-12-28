import { PreviewGrid } from "@/features/shared/components/cell-skin-preview";
import { cn } from "@/lib/utils";
import type { Cell } from "@/types/game";

const HIDDEN: Cell = { status: "hidden", value: 0 };
const FLAG: Cell = { status: "flagged", value: 0 };
const one: Cell = { status: "revealed", value: 1 };
const two: Cell = { status: "revealed", value: 2 };

/** Top row: hidden cells. Bottom row: the numbers. `safe` = columns of the top row. */
const PATTERNS = {
  // Mines are under the 2nd and 4th hidden cells, so every number is consistent.
  oneOne: {
    columns: 4,
    wall: true,
    safe: [2],
    grid: [HIDDEN, HIDDEN, HIDDEN, HIDDEN, one, one, two, one],
  },
  oneTwoOne: { columns: 3, wall: false, safe: [1], grid: [FLAG, HIDDEN, FLAG, one, two, one] },
  oneTwoTwoOne: {
    columns: 4,
    wall: false,
    safe: [0, 3],
    grid: [HIDDEN, FLAG, FLAG, HIDDEN, one, two, two, one],
  },
};

/** A static example grid, drawn with the default skin (Green Grass). */
export function PatternGrid({
  pattern,
  label,
}: {
  pattern: keyof typeof PATTERNS;
  label: string;
}) {
  const { columns, wall, safe, grid } = PATTERNS[pattern];

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative flex", wall && "border-l-4 border-foreground")}
    >
      <PreviewGrid skin="default" grid={grid} gridSize={columns} rows={2} />
      <div className="absolute inset-x-0 top-0 flex">
        {Array.from({ length: columns }, (_, column) => (
          <span
            key={column}
            className="flex size-10 items-center justify-center font-bold text-foreground"
          >
            {safe.includes(column) && "✓"}
          </span>
        ))}
      </div>
    </div>
  );
}
