import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  // Old links to blog articles without the /blog prefix (seen as 404 in Search Console).
  async redirects() {
    const slugs = "best-minesweeper-skins-online|best-minesweeper-skins-to-unlock-first";
    return [
      { source: `/:slug(${slugs})`, destination: "/blog/:slug", permanent: true },
      { source: `/:locale(fr|es)/:slug(${slugs})`, destination: "/:locale/blog/:slug", permanent: true },
    ];
  },

  outputFileTracingExcludes: {
    "*": [
      "**/node_modules/@parcel/watcher/**",
      "**/node_modules/@parcel/watcher-*/**",
      "**/node_modules/next-intl-swc-plugin-extractor/**",
    ],
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
// export default nextConfig;