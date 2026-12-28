export const formatTime = (milliseconds: number): string => {
  const totalMs = Math.floor(milliseconds);

  const units = [
    { value: Math.floor(totalMs / 86400000), suffix: "d", pad: 2 },
    { value: Math.floor((totalMs % 86400000) / 3600000), suffix: "h", pad: 2 },
    { value: Math.floor((totalMs % 3600000) / 60000), suffix: "min", pad: 2 },
    { value: Math.floor((totalMs % 60000) / 1000), suffix: "s", pad: 2 },
    { value: totalMs % 1000, suffix: "ms", pad: 3 },
  ];

  const first = units.findIndex((unit) => unit.value > 0);
  if (first === -1) return "0s";

  // Biggest non-zero unit, then the unit right after it. The rest is dropped.
  const parts = [`${units[first].value}${units[first].suffix}`];
  const second = units[first + 1];
  if (second && second.value > 0) {
    parts.push(`${String(second.value).padStart(second.pad, "0")}${second.suffix}`);
  }

  return parts.join(" ");
};

export const formatDateTime = (date: string): string => {
  return new Date(date).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};
