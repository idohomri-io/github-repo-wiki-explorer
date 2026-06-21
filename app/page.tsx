import Link from "next/link";
import { FileText, Folder } from "lucide-react";
import { getWikiTree } from "@/lib/github";
import { getCategoryColor } from "@/lib/categoryColor";
import { humanize } from "@/lib/humanize";

export default async function Home() {
  const tree = await getWikiTree();

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-xl font-semibold text-gray-900">Welcome</h1>
      <p className="mt-1 text-sm text-gray-500">Pick a category to start browsing.</p>

      {tree.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-500">
          No pages found yet. Add a markdown file to the repo to see it here.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tree.map((node) => {
            const color = getCategoryColor(node.name);
            const href = `/${node.type === "page" ? node.path.replace(/\.md$/i, "") : node.path}`;
            return (
              <Link
                key={node.path}
                href={href}
                className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-indigo-200 hover:shadow-sm"
              >
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                    node.type === "folder" ? `${color.chipBg} ${color.chipText}` : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {node.type === "folder" ? <Folder className="size-4" /> : <FileText className="size-4" />}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">{humanize(node.name)}</p>
                  {node.type === "folder" && (
                    <p className="text-xs text-gray-500">
                      {node.children.length} {node.children.length === 1 ? "item" : "items"}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
