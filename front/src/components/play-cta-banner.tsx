import { Play } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@/components/sign-in-button";
import { getSkinColors } from "@/components/skin-page-parts";
import { CellSkins } from "@/features/skins/cells/skins";
import { RotatingSkinBanner, type RotatingSkin } from "@/components/rotating-skin-banner";
import type { CellSkin } from "@/types/bff";

/** Skins shown in turn in the top banner (tint + board), every 1.5 seconds. */
const BANNER_SKINS: RotatingSkin[] = (
  [
    "classic",
    "flowerfloor",
    "beach",
    "igloo",
    "paper-cutout",
    "minimal-zoned",
    "antic",
    "void-orchid",
  ] satisfies CellSkin[]
).map((id) => ({ id, ...getSkinColors(CellSkins[id]?.ogColors) }));

/**
 * Top-of-page "go play" banner for blog pages. Same feel as the skin page hero:
 * soft skin tint + board preview, both cycling through a few skins.
 * The tint is skin colour (like the skin page heroes), not UI chrome.
 * No heading on purpose: the page keeps its own single H1.
 */
export async function PlayCtaBanner() {
  const t = await getTranslations("playCta");

  return (
    <RotatingSkinBanner skins={BANNER_SKINS} ariaLabel={t("ariaLabel")}>
      <p className="text-xl font-medium text-foreground">{t("pitch")}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button asChild className="h-11 w-full px-6 sm:w-auto">
          <Link href="/" prefetch>
            <Play />
            {t("playNow")}
          </Link>
        </Button>
        <SignInButton
          label={t("signIn")}
          placement="blog_banner"
          className="h-11 w-full px-6 sm:w-auto"
        />
      </div>
      <p className="text-sm text-muted-foreground">{t("helper")}</p>
    </RotatingSkinBanner>
  );
}

/** Smaller "go play" block for the end of an article. */
export async function PlayCtaEnd() {
  const t = await getTranslations("playCta");

  return (
    <section
      aria-label={t("ariaLabel")}
      className="flex flex-col items-center gap-4 rounded-lg border bg-background p-5 text-center shadow-sm sm:flex-row sm:justify-between sm:text-left"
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
