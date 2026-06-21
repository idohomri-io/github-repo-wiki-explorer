import { githubConfig } from "./config";

export type TreeNode =
  | { type: "folder"; name: string; path: string; children: TreeNode[] }
  | { type: "page"; name: string; path: string };

type GitTreeEntry = {
  path: string;
  type: "blob" | "tree";
};

function githubHeaders(): HeadersInit {
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  if (githubConfig.token) {
    headers.Authorization = `Bearer ${githubConfig.token}`;
  }
  return headers;
}

async function githubFetch(url: string): Promise<Response> {
  const res = await fetch(url, { headers: githubHeaders(), cache: "no-store" });
  if (!res.ok) {
    if (res.status === 403) {
      throw new Error(
        "GitHub API rate limit exceeded. Set GITHUB_TOKEN in .env.local to raise the limit."
      );
    }
    if (res.status === 404) {
      throw new Error(`GitHub resource not found: ${url}`);
    }
    throw new Error(`GitHub API error ${res.status} for ${url}`);
  }
  return res;
}

/** Fetches the full repo tree (recursively) and builds a nested folder/page structure containing only markdown files. */
export async function getWikiTree(): Promise<TreeNode[]> {
  const { owner, repo, branch } = githubConfig;
  const url = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`;
  const res = await githubFetch(url);
  const data = (await res.json()) as { tree: GitTreeEntry[]; truncated?: boolean };

  const mdPaths = data.tree
    .filter(
      (entry) =>
        entry.type === "blob" &&
        entry.path.toLowerCase().endsWith(".md") &&
        !/^readme\.md$/i.test(entry.path)
    )
    .map((entry) => entry.path);

  return buildTree(mdPaths);
}

function buildTree(paths: string[]): TreeNode[] {
  const root: TreeNode[] = [];
  const folders = new Map<string, TreeNode & { type: "folder" }>();

  for (const fullPath of paths) {
    const segments = fullPath.split("/");
    let siblings = root;
    let currentPath = "";

    for (let i = 0; i < segments.length - 1; i++) {
      const name = segments[i];
      currentPath = currentPath ? `${currentPath}/${name}` : name;

      let folder = folders.get(currentPath);
      if (!folder) {
        folder = { type: "folder", name, path: currentPath, children: [] };
        folders.set(currentPath, folder);
        siblings.push(folder);
      }
      siblings = folder.children;
    }

    const fileName = segments[segments.length - 1];
    siblings.push({ type: "page", name: fileName.replace(/\.md$/i, ""), path: fullPath });
  }

  sortTree(root);
  return root;
}

function sortTree(nodes: TreeNode[]): void {
  nodes.sort((a, b) => {
    if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  for (const node of nodes) {
    if (node.type === "folder") sortTree(node.children);
  }
}

/** Finds the node matching a URL slug (array of path segments, page slugs without the .md extension). */
export function findNode(tree: TreeNode[], slug: string[]): TreeNode | null {
  let nodes = tree;
  let node: TreeNode | null = null;

  for (let i = 0; i < slug.length; i++) {
    const segment = slug[i];
    const isLast = i === slug.length - 1;
    const match = nodes.find(
      (n) => n.name === segment && (isLast || n.type === "folder")
    );
    if (!match) return null;
    node = match;
    nodes = match.type === "folder" ? match.children : [];
  }

  return node;
}

export async function getMarkdownContent(path: string): Promise<string> {
  const { owner, repo, branch } = githubConfig;
  const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch markdown file: ${path}`);
  }
  return res.text();
}

export function rawFileUrl(path: string): string {
  const { owner, repo, branch } = githubConfig;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}
