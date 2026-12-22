import Grid from "@/features/homepage/components/grid";
import { GameProvider } from "./game-provider";
import Timer from "./components/timer";
import Menu from "./components/menu";
import MenuMobile from "./components/menu-mobile";
import LoseDialog from "./components/lose-dialog";
import WinDialog from "./components/win-dialog";
import { getServerSession } from "next-auth";
import { getUser } from "@/types/bff/uncached-functions";
import type { CellSkin } from "@/types/bff";
import { Link } from "@/i18n/navigation";
import { getPublishedSkinsWithMeta } from "@/features/skins/cells/skins";
import { getPublishedBackgroundSkins } from "@/features/skins/backgrounds";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("homepage");
  const locale = await getLocale();
  const session = await getServerSession();
  const userEmail = session?.user?.email;
  const user = userEmail ? await getUser(userEmail) : null;
  const selectedCellSkin: CellSkin = user?.selectedSkin?.cells ?? "default";
  const allCellSkins = getPublishedSkinsWithMeta(locale);
  const allBackgroundSkins = getPublishedBackgroundSkins(locale);

  return (
    <GameProvider>
      <div className="w-full h-dvh md:h-screen flex flex-col items-center justify-center">
        <div className="sr-only">
          <h1>{t("h1")}</h1>

          <h2>{t("seo.rankTitle")}</h2>
          <p>{t("seo.rankText")}</p>

          <h2>{t("seo.leaderboardsTitle")}</h2>
          <p>{t("seo.leaderboardsText")}</p>

          <h2>{t("seo.statsTitle")}</h2>
          <p>{t("seo.statsText")}</p>

          <h2>{t("seo.skinsTitle")}</h2>
          <p>{t("seo.skinsText")}</p>

          <h2>{t("seo.howToTitle")}</h2>
          <p>{t("seo.howToText")}</p>

          <h2>{t("seo.availableTitle")}</h2>
          <p>{t("seo.availableText")}</p>
          <nav aria-label={t("seo.allSkins")}>
            <h3>{t("seo.cellSkins")}</h3>
            <ul>
              {allCellSkins.map((skin) => (
                <li key={skin.slug}>
                  <Link href={`/skins/${skin.slug}`}>
                    {t("seo.cellSkinLink", {
                      name: skin.name,
                      description: skin.description,
                    })}
                  </Link>
                </li>
              ))}
            </ul>
            <h3>{t("seo.backgroundSkins")}</h3>
            <ul>
              {allBackgroundSkins.map((skin) => (
                <li key={skin.slug}>
                  <Link href={`/skins/background/${skin.slug}`}>
                    {t("seo.backgroundSkinLink", {
                      name: skin.name,
                      description: skin.description,
                    })}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center w-full flex-1 min-h-0 md:flex-none md:gap-4">
          <div className="flex flex-col items-center justify-center gap-3 flex-1 md:contents">
            <Timer plain className="md:hidden" />
            <Grid selectedCellSkin={selectedCellSkin} />
          </div>
          <Menu />
          <LoseDialog />
          <WinDialog />
        </div>
        <MenuMobile />
      </div>
    </GameProvider>
  );
}
