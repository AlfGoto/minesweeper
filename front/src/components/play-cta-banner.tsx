import { Play } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@/components/sign-in-button";
import { getSkinColors } from "@/components/skin-page-parts";
import { CellSkins } from "@/features/skins/cells/skins";
import {
  PreviewGrid,
  DEMO_GRID,
  DEMO_GRID_SIZE,
} from "@/features/shared/components/cell-skin-preview";

const classicColors = getSkinColors(CellSkins.classic?.ogColors);

/**
 * Top-of-page "go play" banner for blog pages. Same feel as the skin page hero
 * (soft Classic tint, big rounded card, Classic board preview).
 * No heading on purpose: the page keeps its own single H1.
 */
export async function PlayCtaBanner() {
  const t = await getTranslations("playCta");

  return (
    <section
      aria-label={t("ariaLabel")}
      className="flex items-center gap-8 rounded-xl border p-5 shadow-sm md:p-8"
      style={{ backgroundImage: `linear-gradient(to bottom, ${classicColors.tint}, white)` }}
    >
      <div className="flex flex-1 flex-col gap-4">
        <p className="text-xl font-medium text-foreground">{t("pitch")}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild className="h-11 w-full px-6 sm:w-auto">
            <Link href="/" prefetch>
              <Play />
              {t("playNow")}
            </Link>
          </Button>
          <SignInButton label={t("signIn")} className="h-11 w-full px-6 sm:w-auto" />
        </div>
        <p className="text-sm text-muted-foreground">{t("helper")}</p>
      </div>

      <div
        aria-hidden
        className="hidden flex-none rounded-xl p-3 shadow-lg sm:block"
        style={{ backgroundColor: classicColors.dark }}
      >
        <div className="overflow-hidden rounded-lg">
          <PreviewGrid
            skin="classic"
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

/** Smaller "go play" block for the end of an article. */
export async function PlayCtaEnd() {
  const t = await getTranslations("playCta");

  return (
    <section
      aria-label={t("ariaLabel")}
      className="flex flex-col items-center gap-4 rounded-xl border p-5 text-center sm:flex-row sm:justify-between sm:text-left"
      style={{ backgroundImage: `linear-gradient(to bottom, ${classicColors.tint}, white)` }}
    >
      <p className="text-lg font-medium text-foreground">{t("endPitch")}</p>
      <Button asChild className="h-11 w-full px-6 sm:w-auto">
        <Link href="/" prefetch>
          <Play />
          {t("playNow")}
        </Link>
      </Button>
    </section>
  );
}
