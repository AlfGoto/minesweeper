import { routing } from "@/i18n/routing";
import { initAnalytics, track } from "@/lib/analytics";

const LOCALE_PREFIX = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

function withoutLocale(pathname: string) {
  return pathname.replace(LOCALE_PREFIX, "") || "/";
}

/** One listener for every link to the game, so new pages are covered without extra code. */
function trackPlayLinks(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link || link.origin !== window.location.origin) return;
  // Navigation links, not calls to play.
  if (link.closest("nav, footer")) return;

  const fromPath = withoutLocale(window.location.pathname);
  if (fromPath === "/" || withoutLocale(link.pathname) !== "/") return;

  track("play_cta_clicked", { from_path: fromPath });
}

initAnalytics();
// Capture phase: runs before the click changes the page.
document.addEventListener("click", trackPlayLinks, { capture: true });
