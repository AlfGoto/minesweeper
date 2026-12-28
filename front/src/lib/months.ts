export const FIRST_MONTH = "2026-07";

// A valid month key (yyyy-MM) from the first month to the current UTC month
export const isValidMonth = (month: string): boolean => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return false;
  return month >= FIRST_MONTH && month <= new Date().toISOString().slice(0, 7);
};

// Month name and year apart for a yyyy-MM key, always in UTC
export const formatMonthParts = (
  month: string,
  locale: string,
): { name: string; year: string } => {
  const parts = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${month}-01T00:00:00Z`));
  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  return { name: get("month"), year: get("year") };
};

// Month name for a yyyy-MM key, always in UTC
export const formatMonth = (month: string, locale: string): string =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
