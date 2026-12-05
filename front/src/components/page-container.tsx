import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const widths = {
  narrow: "max-w-3xl",
  default: "max-w-4xl",
  wide: "max-w-6xl",
} as const;

/**
 * Same shell as the skins page: "Back to game" on top, content in a white
 * bordered card so text stays readable on any background skin.
 */
export async function PageContainer({
  size = "default",
  className,
  breadcrumbs,
  before,
  children,
}: {
  size?: keyof typeof widths;
  className?: string;
  /** Shown left of "Back to game", in the same row. */
  breadcrumbs?: React.ReactNode;
  /** Rendered between the top row and the white card (e.g. a play banner). */
  before?: React.ReactNode;
  children: React.ReactNode;
}) {
  const t = await getTranslations("homepage");

  return (
    <main className={cn("mx-auto w-full p-4 md:p-8 flex flex-col gap-4", widths[size])}>
      <div
        className={cn(
          "flex flex-wrap items-center gap-3",
          breadcrumbs ? "justify-between" : "justify-end",
        )}
      >
        {breadcrumbs && <div className="[&_nav]:mb-0">{breadcrumbs}</div>}
        <Link href="/" prefetch>
          <Button>{t("backToGame")}</Button>
        </Link>
      </div>
      {before}
      <div className={cn("rounded-lg border bg-white p-4 md:p-8", className)}>
        {children}
      </div>
    </main>
  );
}
