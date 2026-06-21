const CATEGORY_COLORS = [
  { chipBg: "bg-blue-50", chipText: "text-blue-600" },
  { chipBg: "bg-sky-50", chipText: "text-sky-600" },
  { chipBg: "bg-amber-50", chipText: "text-amber-600" },
  { chipBg: "bg-emerald-50", chipText: "text-emerald-600" },
  { chipBg: "bg-rose-50", chipText: "text-rose-600" },
  { chipBg: "bg-cyan-50", chipText: "text-cyan-600" },
] as const;

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** Returns a deterministic pastel chip color for a top-level category name, so a category and everything beneath it shares one color. */
export function getCategoryColor(topLevelName: string) {
  return CATEGORY_COLORS[hash(topLevelName) % CATEGORY_COLORS.length];
}
