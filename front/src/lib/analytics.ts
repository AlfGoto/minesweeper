import posthog from "posthog-js";

// Public ingestion token, visible in the browser by design. Not a secret.
const POSTHOG_TOKEN = "phc_nC7tWMaGWPMWySPX5b8RAnaSmTCFgZXRn4j9WeizyNqL";
const POSTHOG_HOST = "https://eu.i.posthog.com";

/** Localhost and PR previews never send events, so the numbers stay clean. */
const TRACKED_HOSTS = ["minesweeper.fr", "www.minesweeper.fr"];

export type SignInPlacement =
  | "menu"
  | "more_sheet"
  | "win_dialog"
  | "lose_dialog"
  | "collection_banner"
  | "skin_page"
  | "blog_banner"
  | "stats_page";

/** "unknown" while the session is still loading. */
export type PlayerType = "player" | "visitor" | "unknown";

type AnalyticsEvents = {
  /** First cell revealed. */
  game_started: { player_type: PlayerType };
  game_ended: {
    result: "won" | "lost";
    duration_seconds: number;
    revealed_cells: number;
    flags: number;
    player_type: PlayerType;
  };
  /** Game abandoned before winning or losing, as defined in CONTEXT.md. */
  game_restarted: { duration_seconds: number; player_type: PlayerType };
  sign_in_clicked: { placement: SignInPlacement };
  /** Click on a link to the game from another page. `from_path` has no locale prefix. */
  play_cta_clicked: { from_path: string };
};

export function initAnalytics() {
  if (!TRACKED_HOSTS.includes(window.location.hostname)) return;

  posthog.init(POSTHOG_TOKEN, {
    api_host: POSTHOG_HOST,
    defaults: "2026-08-30",
    // No cookie and no local storage, so no consent banner for PostHog.
    // Never call posthog.identify() in this mode.
    cookieless_mode: "always",
    // Off on purpose: every cell click would be an event.
    autocapture: false,
    rageclick: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
  });
}

/** Does nothing when PostHog is not running. Analytics must never break the game. */
export function track<E extends keyof AnalyticsEvents>(
  event: E,
  properties: AnalyticsEvents[E],
  { leavingPage = false }: { leavingPage?: boolean } = {},
) {
  if (typeof window === "undefined" || !posthog.__loaded) return;
  posthog.capture(
    event,
    properties,
    leavingPage ? { send_instantly: true, transport: "sendBeacon" } : undefined,
  );
}
