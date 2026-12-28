import { Suspense } from "react";
import { Play } from "lucide-react";
import { getServerSession } from "next-auth";
import { CurrentMonthLeaderboard } from "./components/current-month-leaderboard";
import { Leaderboard } from "./components/leaderboard";
import { TotalTimeLeaderboard } from "./components/total-time-leaderboard";
import { Stats } from "./components/stats";
import { LatestGames } from "./components/latest-games";
import { BestGames } from "./components/best-games";
import { ResponsiveTabs } from "./components/responsive-tabs";
import { StatsHeader } from "./components/stats-header";
import { getStats, getLatestGames, getBest10Games } from "@/lib/api";
import {
  LeaderboardSkeleton,
  StatsSkeleton,
  GamesSkeleton,
} from "./components/skeletons";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@/components/sign-in-button";
import { getTranslations } from "next-intl/server";

export async function StatsPage() {
  const session = await getServerSession();
  const userEmail = session?.user?.email;
  const t = await getTranslations("statsPage");

  return (
    <div className="max-w-[1000px] mx-auto w-full h-full flex flex-col justify-center m-4 rounded-lg p-4 gap-6">
      {!userEmail && <h1 className="text-3xl font-bold">{t("leaderboard")}</h1>}
      {userEmail && (
        <StatsHeader
          userName={session.user?.name ?? undefined}
          userImage={session.user?.image ?? undefined}
        />
      )}

      <Suspense fallback={<LeaderboardSkeleton />}>
        <ResponsiveTabs
          defaultValue="current-month"
          items={[
            {
              value: "current-month",
              label: `📅 ${t("currentMonth.tab")}`,
              trigger: (
                <>
                  <span className="text-2xl">📅</span>
                  <h2 className="text-2xl font-bold">
                    {t("currentMonth.tab")}
                  </h2>
                </>
              ),
              content: (
                <>
                  <CurrentMonthLeaderboard />
                  <div className="text-center mt-4">
                    <Link
                      href="/stats/leaderboard/monthly"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {t("currentMonth.monthlyIndex")} →
                    </Link>
                  </div>
                </>
              ),
            },
            {
              value: "latest-games",
              label: `🏆 ${t("leaderboard")}`,
              trigger: (
                <>
                  <span className="text-2xl">🏆</span>
                  <h2 className="text-2xl font-bold">{t("leaderboard")}</h2>
                </>
              ),
              content: (
                <>
                  <Leaderboard />
                  <div className="text-center mt-4">
                    <Link
                      href="/stats/leaderboard/best-times"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {t("viewAll")} →
                    </Link>
                  </div>
                </>
              ),
            },
            {
              value: "total-time",
              label: `⏱️ ${t("totalTime")}`,
              trigger: (
                <>
                  <span className="text-2xl">⏱️</span>
                  <h2 className="text-2xl font-bold">{t("totalTime")}</h2>
                </>
              ),
              content: (
                <>
                  <TotalTimeLeaderboard />
                  <div className="text-center mt-4">
                    <Link
                      href="/stats/leaderboard/time-played"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {t("viewAll")} →
                    </Link>
                  </div>
                </>
              ),
            },
          ]}
        />
      </Suspense>

      {userEmail ? (
        <>
          <Suspense fallback={<StatsSkeleton />}>
            <UserStats userEmail={userEmail} />
          </Suspense>

          <Suspense fallback={<GamesSkeleton />}>
            <UserGames userEmail={userEmail} />
          </Suspense>
        </>
      ) : (
        <LoginPrompt />
      )}

      <div className="flex justify-center gap-1 mt-6 text-gray-500 text-sm">
        {t("contactMe")}
        <a href="mailto:contact@minesweeper.fr" className="underline">
          alf@minesweeper.fr
        </a>
      </div>
    </div>
  );
}

async function LoginPrompt() {
  const [t, tCta] = await Promise.all([
    getTranslations("statsPage"),
    getTranslations("playCta"),
  ]);
  return (
    <div className="flex flex-col gap-4 w-full rounded-xl border border-gray-200 p-4">
      <h2 className="text-xl font-bold">{t("yourStats")}</h2>
      <p>{t("loginPrompt")}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button asChild className="h-11 w-full px-6 sm:w-auto">
          <Link href="/" prefetch>
            <Play />
            {tCta("playNow")}
          </Link>
        </Button>
        <SignInButton
          placement="stats_page"
          label={tCta("signIn")}
          className="h-11 w-full px-6 sm:w-auto"
        />
      </div>
    </div>
  );
}

async function UserStats({ userEmail }: { userEmail: string }) {
  const t = await getTranslations("statsPage");
  const stats = await getStats(userEmail);
  return <Stats stats={stats} title={t("yourStats")} />;
}

async function UserGames({ userEmail }: { userEmail: string }) {
  const t = await getTranslations("statsPage");
  const [latestGames, bestGames] = await Promise.all([
    getLatestGames(userEmail),
    getBest10Games(userEmail),
  ]);

  return (
    <ResponsiveTabs
      defaultValue="latest-games"
      items={[
        {
          value: "latest-games",
          label: `🕹️ ${t("latestGames")}`,
          trigger: (
            <>
              <span className="text-2xl">🕹️</span>
              <h2 className="text-2xl font-bold">{t("latestGames")}</h2>
            </>
          ),
          content: <LatestGames games={latestGames} />,
        },
        {
          value: "best-games",
          label: `🏆 ${t("bestGames")}`,
          trigger: (
            <>
              <span className="text-2xl">🏆</span>
              <h2 className="text-2xl font-bold">{t("bestGames")}</h2>
            </>
          ),
          content: <BestGames games={bestGames} />,
        },
      ]}
    />
  );
}
