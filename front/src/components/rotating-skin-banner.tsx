"use client";

import { useEffect, useState } from "react";
import {
  PreviewGrid,
  DEMO_GRID,
  DEMO_GRID_SIZE,
} from "@/features/shared/components/cell-skin-preview";
import type { CellSkin } from "@/types/bff";

const INTERVAL_MS = 1500;

export type RotatingSkin = { id: CellSkin; dark: string; tint: string };

/**
 * Banner shell whose background tint and board preview switch skin every 1.5 seconds,
 * same colours as each skin page hero. Stays on the first skin when the reader
 * prefers reduced motion. `children` is the (server-rendered) text and buttons.
 */
export function RotatingSkinBanner({
  skins,
  ariaLabel,
  children,
}: {
  skins: RotatingSkin[];
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (skins.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % skins.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [skins.length]);

  const skin = skins[index];

  return (
    <section
      aria-label={ariaLabel}
      className="relative isolate flex items-center gap-8 overflow-hidden rounded-xl border p-5 shadow-sm md:p-8"
    >
      {/* One layer per skin, cross-faded: gradients can't be transitioned directly. */}
      {skins.map((s, i) => (
        <div
          key={s.id}
          aria-hidden
          className="absolute inset-0 -z-10 transition-opacity duration-700"
          style={{
            backgroundImage: `linear-gradient(to bottom, ${s.tint}, white)`,
            opacity: i === index ? 1 : 0,
          }}
        />
      ))}

      <div className="flex flex-1 flex-col gap-4">{children}</div>

      <div
        aria-hidden
        className="hidden flex-none rounded-xl p-3 shadow-lg transition-colors duration-700 sm:block"
        style={{ backgroundColor: skin.dark }}
      >
        <div className="overflow-hidden rounded-lg">
          <PreviewGrid
            skin={skin.id}
            grid={DEMO_GRID}
            gridSize={DEMO_GRID_SIZE}
            className="grid w-40 md:w-48"
            cellClassName="aspect-square text-sm"
          />
        </div>
      </div>
    </section>
  );
}
