import { Metadata } from "next";
import Image from "next/image";
import { use } from "react";
import { ArrowRight } from "lucide-react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getMonthlyIndex } from "@/lib/api";
import { generateAlternates, generateOgImages } from "@/lib/seo-config";
import { formatMonth, formatMonthParts } from "@/lib/months";
import { formatTime } from "@/lib/dates";
import { createPlayerSlug } from "@/lib/utils";
import { PageContainer } from "@/components/page-container";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MonthCountdown } from "@/features/stats/components/month-countdown";

type Params = Promise<{ locale: string }>;

const PATH = "/stats/leaderboard/monthly";

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "leaderboardPage" });
  const alternates = generateAlternates(PATH, locale);
  const title = t("monthlyIndexTitle");
  const description = t("monthlyIndexDescription");

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: "Minesweeper",
      type: "website",
      images: generateOgImages(PATH, title),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function MonthlyIndexPage({ params }: { params: Params }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <MonthlyIndexContent locale={locale} />;
}

async function MonthlyIndexContent({ locale }: { locale: string }) {
  const [months, t] = await Promise.all([
    getMonthlyIndex(),
    getTranslations("leaderboardPage"),
  ]);

  // Newest first
  const sorted = [...months].sort((a, b) => b.month.localeCompare(a.month));
  const currentMonth = new Date().toISOString().slice(0, 7);

  return (
    <PageContainer
      breadcrumbs={
        <Breadcrumbs
          items={[
            { label: "Minesweeper", href: "/" },
            { label: t("stats"), href: "/stats" },
            { label: t("monthlyIndexBreadcrumb") },
          ]}
        />
      }
    >
      <header className="mb-8">
        <h1 className="mb-4 text-4xl font-bold text-foreground">
          {t("monthlyIndexHeading")}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t("monthlyIndexSubtitle")}
        </p>
      </header>

      <div>
        {sorted.map(({ month, top3 }) => {
          const label = formatMonth(month, locale);
          const { name, year } = formatMonthParts(month, locale);
          const players = top3.slice(0, 3);
          const href = `${PATH}/${month}`;
          return (
            <section
              key={month}
              className="relative border-l-2 border-border pb-9 pl-4.5 md:grid md:pb-0 md:grid-cols-[calc(var(--spacing)*42)_minmax(0,1fr)] md:border-l-0 md:pl-0"
            >
              {/* Mobile dot, on the month name */}
              <span
                aria-hidden
                className="absolute top-2 -left-1.75 size-3 rounded-full bg-primary ring-4 ring-background md:hidden"
              />
              <div className="mb-3 md:mb-0">
                <h2 className="text-2xl font-semibold text-foreground">
                  <Link href={href} className="hover:underline">
                    <span className="block first-letter:uppercase">{name}</span>
                    <span className="block text-sm font-normal text-muted-foreground">
                      {year}
                    </span>
                  </Link>
                </h2>
                {month === currentMonth && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    <MonthCountdown short />
                  </p>
                )}
              </div>

              <div className="relative md:border-l-2 md:border-border md:pl-6 md:pb-9">
                {/* Desktop dot, centered on the 1st player row */}
                <span
                  aria-hidden
                  className="absolute top-5 -left-1.75 hidden size-3 rounded-full bg-primary ring-4 ring-background md:block"
                />
                <ol>
                  {players.map((game, index) => (
                    <li key={`${game.userId}-${index}`}>
                      <Link
                        href={`/players/${createPlayerSlug(game.userName, game.userId)}`}
                        className="flex h-13 items-center gap-3 rounded-md hover:bg-accent"
                      >
                        <span className="w-4 shrink-0 font-medium tabular-nums text-muted-foreground">
                          {index + 1}
                        </span>
                        <Image
                          src={game.userPicture}
                          alt={game.userName}
                          width={36}
                          height={36}
                          className="shrink-0 rounded-full"
                        />
                        <span className="min-w-0 flex-1 truncate font-medium">
                          {game.userName}
                        </span>
                        <span className="whitespace-nowrap text-right font-semibold tabular-nums">
                          {formatTime(game.time)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
                {players.length === 3 && (
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-medium hover:underline"
                  >
                    {t("monthlyIndexFull")}
                    <span className="sr-only"> {label}</span>
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </PageContainer>
  );
}
