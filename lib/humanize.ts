/** Converts a kebab/snake-case slug segment (e.g. "how-to") into a Title Case label (e.g. "How To"). */
export function humanize(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
