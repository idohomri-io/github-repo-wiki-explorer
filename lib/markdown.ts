import { rawFileUrl } from "./github";

/** Strips a leading YAML frontmatter block (--- ... ---) from markdown content. */
export function stripFrontmatter(content: string): string {
  return content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
}

function isAbsolute(href: string): boolean {
  return /^([a-z]+:)?\/\//i.test(href) || href.startsWith("#") || href.startsWith("mailto:");
}

/** Resolves a relative path (e.g. "../other.md", "./img.png") against the directory of the current page. */
export function resolveRelativePath(currentFilePath: string, relativeHref: string): string {
  const currentDir = currentFilePath.split("/").slice(0, -1);
  const segments = [...currentDir, ...relativeHref.split("/")];

  const resolved: string[] = [];
  for (const segment of segments) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") resolved.pop();
    else resolved.push(segment);
  }
  return resolved.join("/");
}

/** Rewrites a markdown-relative href to either an in-app wiki route (.md links) or a raw GitHub URL (everything else). */
export function resolveHref(currentFilePath: string, href: string): string {
  if (isAbsolute(href)) return href;

  const [pathPart, hash] = href.split("#");
  const resolvedPath = resolveRelativePath(currentFilePath, pathPart);

  if (resolvedPath.toLowerCase().endsWith(".md")) {
    const slug = resolvedPath.replace(/\.md$/i, "");
    return `/${slug}${hash ? `#${hash}` : ""}`;
  }

  return rawFileUrl(resolvedPath);
}
