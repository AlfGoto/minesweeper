import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Page, getAllPages, getPageBySlug, getPageMetadata, type GetHref } from "@basalf/cms-next";
import { routing } from "@/i18n/routing";
import { generateAlternates, isBlogPagePublished } from "@/lib/seo-config";
import { PageContainer } from "@/components/page-container";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PlayCtaBanner, PlayCtaEnd } from "@/components/play-cta-banner";

const AUTHOR = { name: "AlfGoto", url: "https://minesweeper.fr" };

// The lib matches pages by their `url` field (e.g. "/why-minesweeper-fr-stands-out"),
// not by pageId, so the route slug must come from `url`.
function slugFromUrl(url: string): string[] {
  return (url.startsWith("/") ? url.slice(1) : url).split("/");
}

const getHref: GetHref = (slug, locale) => {
  const clean = slugFromUrl(slug).join("/");
  return locale === routing.defaultLocale ? `/blog/${clean}` : `/${locale}/blog/${clean}`;
};

type Locale = (typeof routing.locales)[number];

// The CMS lib falls back to another locale when an article does not exist in the
// requested one (e.g. /fr/blog/x serves the English article). That makes a
// duplicate page, so send the visitor to the locale the article really has.
function redirectIfOtherLocale(cmsPage: { url: string; locale: string } | undefined, locale: string) {
  if (cmsPage && cmsPage.locale !== locale) {
    permanentRedirect(getHref(cmsPage.url, cmsPage.locale));
  }
}

// hreflang alternates only for the locales this article is published in.
async function getBlogAlternates(pageSlug: string, locale: string) {
  // One small read per locale (the lib falls back to another locale, so check page.locale).
  const found = await Promise.all(
    routing.locales.map(async (l) => {
      const page = await getPageBySlug(pageSlug, l);
      return page && page.locale === l && isBlogPagePublished(page) ? l : null;
    })
  );
  const hasLocale = (l: string) => found.includes(l as Locale);
  const { canonical, languages } = generateAlternates(`/blog/${pageSlug}`, locale);

  return {
    canonical,
    languages: Object.fromEntries(
      Object.entries(languages).filter(([l]) =>
        hasLocale(l === "x-default" ? routing.defaultLocale : l)
      )
    ),
  };
}

export async function generateStaticParams() {
  const allPages = await getAllPages();

  return allPages
    .filter((page) => routing.locales.includes(page.locale as Locale))
    .filter(isBlogPagePublished)
    .map((page) => ({
      locale: page.locale,
      slug: slugFromUrl(page.url),
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const pageSlug = slug.join("/");
  const cmsPage = await getPageBySlug(pageSlug, locale);

  if (cmsPage && !isBlogPagePublished(cmsPage)) notFound();
  redirectIfOtherLocale(cmsPage, locale);

  const metadata = await getPageMetadata(pageSlug, locale);
  const alternates = await getBlogAlternates(pageSlug, locale);

  return { ...metadata, alternates };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();

  setRequestLocale(locale);

  const pageSlug = slug.join("/");
  const cmsPage = await getPageBySlug(pageSlug, locale);
  if (cmsPage && !isBlogPagePublished(cmsPage)) notFound();
  redirectIfOtherLocale(cmsPage, locale);

  const url = generateAlternates(`/blog/${pageSlug}`, locale).canonical;
  const t = await getTranslations("blogPage");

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
      ...(cmsPage
        ? [{ "@type": "ListItem", position: 3, name: cmsPage.seo.title, item: url }]
        : []),
    ],
  };

  return (
    <PageContainer
      className="cms-content"
      breadcrumbs={
        <Breadcrumbs
          items={[
            { label: "Minesweeper", href: "/" },
            { label: t("title"), href: "/blog" },
            ...(cmsPage ? [{ label: cmsPage.seo.title }] : []),
          ]}
        />
      }
      before={<PlayCtaBanner />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Page
        slug={pageSlug}
        locale={locale}
        url={url}
        getHref={getHref}
        author={AUTHOR}
      />
      <div className="mt-12">
        <PlayCtaEnd />
      </div>
    </PageContainer>
  );
}
