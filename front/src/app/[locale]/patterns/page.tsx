import type { Metadata } from "next";
import { use } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageContainer } from "@/components/page-container";
import { PlayCta } from "@/components/play-cta";
import { PatternGrid } from "@/features/patterns/pattern-grid";
import { GUESS_PATTERN, PATTERN_GROUPS } from "@/features/patterns/patterns";
import { generateAlternates, generateOgImages } from "@/lib/seo-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "patternsPage" });
  const alternates = generateAlternates("/patterns", locale);
  const title = t("title");
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: "Minesweeper",
      type: "article",
      images: generateOgImages("/patterns", title),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function PatternsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <PatternsContent locale={locale} />;
}

async function PatternsContent({ locale }: { locale: string }) {
  const t = await getTranslations("patternsPage");
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Minesweeper",
        item: generateAlternates("", locale).canonical,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t("breadcrumb"),
        item: generateAlternates("/patterns", locale).canonical,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-green-700">
                Minesweeper
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-green-700">{t("breadcrumb")}</li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="mb-4 text-4xl font-bold">{t("title")}</h1>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
          <p className="mt-4 text-muted-foreground">{t("legend")}</p>
          <p className="mt-2 text-muted-foreground">
            {t.rich("rules", { link: textLink("/how-to-play") })}
          </p>
          <div className="mt-6">
            <PlayCta>{t("playNow")}</PlayCta>
          </div>
        </header>

        {PATTERN_GROUPS.map((group) => (
          <section key={group.id} className="mb-10">
            <h2 className="mb-2 text-2xl font-semibold">{t(`groups.${group.id}.title`)}</h2>
            <p className="mb-6 text-muted-foreground">{t(`groups.${group.id}.description`)}</p>
            <div className="grid gap-4 md:grid-cols-2">
              {group.patterns.map((pattern) => {
                const title = t(`patterns.${pattern.id}.title`);
                return (
                  <article
                    key={pattern.id}
                    id={pattern.id}
                    className="scroll-mt-4 rounded-lg border bg-background p-4"
                  >
                    <h3 className="mb-4 text-lg font-semibold">{title}</h3>
                    <PatternGrid pattern={pattern} label={title} />
                    <p className="mt-3 text-muted-foreground">
                      {t(`patterns.${pattern.id}.description`)}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        <section id="guess" className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold">{t("guess.title")}</h2>
          <PatternGrid pattern={GUESS_PATTERN} label={t("guess.title")} />
          <p className="mt-3 text-muted-foreground">
            {t.rich("guess.description", {
              link: textLink("/blog/how-to-stop-guessing-minesweeper"),
            })}
          </p>
        </section>

        <section className="text-center">
          <PlayCta>{t("playNow")}</PlayCta>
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
