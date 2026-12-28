import { PreviewGrid } from "@/features/shared/components/cell-skin-preview";
import { cn } from "@/lib/utils";
import type { Cell } from "@/types/game";
import type { Pattern } from "./patterns";
import { solvePattern, type SolvedCell } from "./solve-pattern";

function toCell(cell: SolvedCell): Cell {
  if (cell === "mine") return { status: "flagged", value: 0 };
  if (cell === "hidden" || cell === "safe") return { status: "hidden", value: 0 };
  return { status: "revealed", value: cell === "open" ? 0 : cell } as Cell;
}

/** A solved pattern, drawn with the default skin (Green Grass). */
export function PatternGrid({ pattern, label }: { pattern: Pattern; label: string }) {
  const rows = solvePattern(pattern);
  const cells = rows.flat();
  const columns = rows[0].length;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative inline-flex border-foreground",
        pattern.walls?.includes("left") && "border-l-4",
        pattern.walls?.includes("right") && "border-r-4",
      )}
    >
      <PreviewGrid
        skin="default"
        grid={cells.map(toCell)}
        gridSize={columns}
        rows={rows.length}
        cellClassName="size-9 text-base"
      />
      <div
        className="absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {cells.map((cell, index) => (
          <span
            key={index}
            className="flex size-9 items-center justify-center font-bold text-foreground"
          >
            {cell === "safe" && "✓"}
          </span>
        ))}
      </div>
    </div>
  );
}
