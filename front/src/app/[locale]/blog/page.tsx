import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getAllPages } from "@basalf/cms-next";
import { Link } from "@/i18n/navigation";
import { generateAlternates, generateOgImages, isBlogPagePublished } from "@/lib/seo-config";
import { PageContainer } from "@/components/page-container";
import { PlayCta } from "@/components/play-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PlayCtaBanner } from "@/components/play-cta-banner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blogPage" });
  const alternates = generateAlternates("/blog", locale);

  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates,
    openGraph: {
      title: t("title"),
      description: t("metaDescription"),
      url: alternates.canonical,
      siteName: "Minesweeper",
      type: "website",
      images: generateOgImages("/blog", t("title")),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("metaDescription"),
    },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("blogPage");
  const pages = (await getAllPages(locale)).filter(isBlogPagePublished);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Minesweeper", item: "https://minesweeper.fr" },
      {
        "@type": "ListItem",
        position: 2,
        name: t("title"),
        item: generateAlternates("/blog", locale).canonical,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    <PageContainer
      breadcrumbs={
        <Breadcrumbs
          className=""
          items={[{ label: "Minesweeper", href: "/" }, { label: t("title") }]}
        />
      }
      before={<PlayCtaBanner />}
    >
      <h1 className="text-4xl font-bold mb-4 text-gray-900">{t("title")}</h1>
      <p className="text-lg text-gray-600 mb-12">{t("subtitle")}</p>

      {pages.length === 0 ? (
        <p className="text-gray-600">{t("empty")}</p>
      ) : (
        <ul className="space-y-6">
          {pages.map((page) => (
            <li key={page.pageId} className="border-b border-border pb-6">
              <Link
                href={`/blog${page.url.startsWith("/") ? "" : "/"}${page.url}`}
                className="block group"
              >
                <h2 className="text-2xl font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                  {page.seo.title}
                </h2>
                <p className="text-gray-600 mt-2">{page.seo.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <section className="text-center mt-12">
        <PlayCta>{t("playNow")}</PlayCta>
      </section>
    </PageContainer>
    </>
  );
}
