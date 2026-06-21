import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Folder } from "lucide-react";
import { findNode, getMarkdownContent, getWikiTree, type TreeNode } from "@/lib/github";
import { getCategoryColor } from "@/lib/categoryColor";
import { humanize } from "@/lib/humanize";
import { MarkdownPage } from "@/components/MarkdownPage";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default async function WikiPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const tree = await getWikiTree();
  const node = findNode(tree, slug);

  if (!node) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <Breadcrumbs slug={slug} />
      </div>
      {node.type === "page" ? (
        <MarkdownPageView filePath={node.path} />
      ) : (
        <FolderIndex node={node} topLevelName={slug[0]} />
      )}
    </div>
  );
}

async function MarkdownPageView({ filePath }: { filePath: string }) {
  const content = await getMarkdownContent(filePath);
  return <MarkdownPage filePath={filePath} content={content} />;
}

function FolderIndex({ node, topLevelName }: { node: TreeNode & { type: "folder" }; topLevelName: string }) {
  const color = getCategoryColor(topLevelName);
  const count = node.children.length;

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${color.chipBg} ${color.chipText}`}>
          <Folder className="size-5" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{humanize(node.name)}</h1>
          <p className="text-sm text-gray-500">
            {count} {count === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {count === 0 ? (
        <p className="rounded-xl border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-500">
          This category is empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {node.children.map((child) => (
            <Link
              key={child.path}
              href={`/${child.type === "page" ? child.path.replace(/\.md$/i, "") : child.path}`}
              className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-indigo-200 hover:shadow-sm"
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                  child.type === "folder" ? `${color.chipBg} ${color.chipText}` : "bg-gray-100 text-gray-500"
                }`}
              >
                {child.type === "folder" ? <Folder className="size-4" /> : <FileText className="size-4" />}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">{humanize(child.name)}</p>
                {child.type === "folder" && (
                  <p className="text-xs text-gray-500">
                    {child.children.length} {child.children.length === 1 ? "item" : "items"}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
