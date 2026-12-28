import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { use } from "react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { generateAlternates, generateOgImages } from "@/lib/seo-config";
import { PageContainer } from "@/components/page-container";
import { PlayCta } from "@/components/play-cta";
import { PatternGrid } from "./pattern-grid";

async function getFaqStructuredData(locale: string) {
  const t = await getTranslations({ locale, namespace: "howToPlayPage" });
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: t("faq.goal.question"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faq.goal.answer"),
        },
      },
      {
        "@type": "Question",
        name: t("faq.numbers.question"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faq.numbers.answer"),
        },
      },
      {
        "@type": "Question",
        name: t("faq.flag.question"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faq.flag.answer"),
        },
      },
      {
        "@type": "Question",
        name: t("faq.clickMine.question"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faq.clickMine.answer"),
        },
      },
      {
        "@type": "Question",
        name: t("faq.bestStrategy.question"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faq.bestStrategy.answer"),
        },
      },
    ],
  };
}

async function getHowToStructuredData(locale: string) {
  const t = await getTranslations({ locale, namespace: "howToPlayPage" });
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: t("title"),
    description: t("metaDescription"),
    totalTime: "PT5M",
    step: [
      {
        "@type": "HowToStep",
        name: t("rules.clickToReveal.title"),
        text: t("rules.clickToReveal.description"),
      },
      {
        "@type": "HowToStep",
        name: t("rules.numbersShow.title"),
        text: t("rules.numbersShow.description"),
      },
      {
        "@type": "HowToStep",
        name: t("rules.flagMines.title"),
        text: t("rules.flagMines.description"),
      },
      {
        "@type": "HowToStep",
        name: t("rules.avoidMines.title"),
        text: t("rules.avoidMines.description"),
      },
    ],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "howToPlayPage" });
  const alternates = generateAlternates("/how-to-play", locale);

  const titlesByLocale: Record<string, string> = {
    en: "How to Play Minesweeper",
    fr: "Règles du Démineur : comment jouer",
    es: "Cómo jugar al Buscaminas",
  };

  return {
    title: titlesByLocale[locale] || titlesByLocale.en,
    description: t("metaDescription"),
    keywords: [
      "how to play minesweeper",
      "minesweeper rules",
      "minesweeper tutorial",
      "minesweeper guide",
      "minesweeper strategy",
      "minesweeper tips",
      "minesweeper for beginners",
      "learn minesweeper",
      "minesweeper help",
      "comment jouer au démineur",
      "règles démineur",
      "cómo jugar al buscaminas",
    ],
    alternates,
    openGraph: {
      title: titlesByLocale[locale] || titlesByLocale.en,
      description: t("metaDescription"),
      url: alternates.canonical,
      siteName: "Minesweeper",
      type: "article",
      images: generateOgImages("/how-to-play", t("title")),
    },
    twitter: {
      card: "summary_large_image",
      title: titlesByLocale[locale] || titlesByLocale.en,
      description: t("metaDescription"),
    },
  };
}

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Minesweeper",
      item: "https://minesweeper.fr",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "How to Play",
      item: "https://minesweeper.fr/how-to-play",
    },
  ],
};

export default function HowToPlayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <HowToPlayContent locale={locale} />;
}

async function HowToPlayContent({ locale }: { locale: string }) {
  const t = await getTranslations("howToPlayPage");
  const faqStructuredData = await getFaqStructuredData(locale);
  const howToStructuredData = await getHowToStructuredData(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-green-700">
                Minesweeper
              </Link>
            </li>
            <li>/</li>
            <li className="text-green-700 font-medium">{t("breadcrumb")}</li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            {t("title")}
          </h1>
          <p className="text-lg text-gray-600">{t("subtitle")}</p>
        </header>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            {t("objective.title")}
          </h2>
          <p className="text-gray-600">{t("objective.description")}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">
            {t("rules.title")}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <RuleCard
              number="1"
              title={t("rules.clickToReveal.title")}
              description={t("rules.clickToReveal.description")}
            />
            <RuleCard
              number="2"
              title={t("rules.numbersShow.title")}
              description={t("rules.numbersShow.description")}
            />
            <RuleCard
              number="3"
              title={t("rules.flagMines.title")}
              description={t("rules.flagMines.description")}
            />
            <RuleCard
              number="4"
              title={t("rules.avoidMines.title")}
              description={t("rules.avoidMines.description")}
            />
          </div>
          <div className="mt-6 text-center">
            <PlayCta>{t("playNow")}</PlayCta>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            {t("numbers.title")}
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <div
                key={num}
                className="flex aspect-square items-center justify-center rounded-lg bg-gray-100 border text-2xl font-bold"
                style={{
                  color:
                    num === 1
                      ? "#3b82f6"
                      : num === 2
                        ? "#22c55e"
                        : num === 3
                          ? "#ef4444"
                          : num === 4
                            ? "#8b5cf6"
                            : num === 5
                              ? "#eab308"
                              : num === 6
                                ? "#ec4899"
                                : num === 7
                                  ? "#f97316"
                                  : "#6b7280",
                }}
              >
                {num}
              </div>
            ))}
          </div>
          <p className="text-gray-500">{t("numbers.description")}</p>
          <p className="mt-2 text-muted-foreground">
            {t("numbers.defaultSkin")}
            {/* This post only exists in English. */}
            {locale === "en" && (
              <>
                {" "}
                {t.rich("numbers.colorsLink", {
                  link: textLink("/blog/minesweeper-colors-explained"),
                })}
              </>
            )}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            {t("strategy.title")}
          </h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>
                <strong className="text-gray-900">{t("strategy.startCenter")}</strong> -{" "}
                {t("strategy.startCenterDesc")}
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>
                <strong className="text-gray-900">{t("strategy.patterns")}</strong> -{" "}
                {t("strategy.patternsDesc")}
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>
                <strong className="text-gray-900">{t("strategy.corners")}</strong> -{" "}
                {t("strategy.cornersDesc")}
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>
                <strong className="text-gray-900">{t("strategy.countMines")}</strong> -{" "}
                {t("strategy.countMinesDesc")}
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>
                <strong className="text-gray-900">{t("strategy.takeTime")}</strong> -{" "}
                {t("strategy.takeTimeDesc")}
              </span>
            </li>
          </ul>
          <p className="mt-4 text-muted-foreground">
            {t.rich("strategy.glossary", {
              link: textLink("/blog/minesweeper-glossary"),
            })}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">
            {t("patterns.title")}
          </h2>
          <p className="text-muted-foreground">{t("patterns.intro")}</p>
          <p className="mt-2 mb-6 text-muted-foreground">{t("patterns.legend")}</p>
          <div className="space-y-4">
            {(["oneOne", "oneTwoOne", "oneTwoTwoOne"] as const).map((pattern) => (
              <div
                key={pattern}
                className="flex flex-col items-start gap-4 rounded-lg border bg-background p-4 sm:flex-row sm:items-center"
              >
                <div className="flex shrink-0 sm:w-44 sm:justify-center">
                  <PatternGrid
                    pattern={pattern}
                    label={t(`patterns.${pattern}.alt`)}
                  />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {t(`patterns.${pattern}.title`)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(`patterns.${pattern}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-muted-foreground">
            {t.rich("patterns.more", {
              link: textLink("/blog/how-to-stop-guessing-minesweeper"),
            })}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">
            {t("faq.title")}
          </h2>
          <div className="space-y-4">
            <FAQItem
              question={t("faq.goal.question")}
              answer={t("faq.goal.answer")}
            />
            <FAQItem
              question={t("faq.numbers.question")}
              answer={t("faq.numbers.answer")}
            />
            <FAQItem
              question={t("faq.flag.question")}
              answer={t("faq.flag.answer")}
            />
            <FAQItem
              question={t("faq.clickMine.question")}
              answer={t("faq.clickMine.answer")}
            />
            <FAQItem
              question={t("faq.bestStrategy.question")}
              answer={t("faq.bestStrategy.answer")}
            />
          </div>
        </section>

        <section className="text-center mb-8">
          <PlayCta>{t("playNow")}</PlayCta>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-gray-900">
            {t("quickLinks.title")}
          </h2>
          <div className="flex flex-wrap gap-3">
            <QuickLink href="/" label={t("quickLinks.playGame")} />
            <QuickLink href="/skins" label={t("quickLinks.browseSkins")} />
            <QuickLink href="/players" label={t("quickLinks.leaderboard")} />
            <QuickLink href="/stats" label={t("quickLinks.myStats")} />
            <QuickLink href="/map" label={t("quickLinks.sitemap")} />
            <QuickLink href="/reddit" label={t("quickLinks.about")} />
            <QuickLink href="/blog" label={t("quickLinks.blog")} />
          </div>
        </section>
      </PageContainer>
    </>
  );
}

function textLink(href: string) {
  return function TextLink(chunks: React.ReactNode) {
    return (
      <Link href={href} className="text-green-700 underline">
        {chunks}
      </Link>
    );
  };
}

function RuleCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border">
      <h3 className="text-lg font-semibold mb-2 text-gray-900">
        {number}. {title}
      </h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border">
      <h3 className="font-medium text-gray-900 mb-2">{question}</h3>
      <p className="text-gray-600">{answer}</p>
    </div>
  );
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="border border-gray-200 hover:border-green-400 hover:bg-green-50 px-4 py-2 rounded-lg transition-colors text-gray-700"
    >
      {label}
    </Link>
  );
}
