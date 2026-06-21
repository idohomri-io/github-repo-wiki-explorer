"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, FileText, Folder } from "lucide-react";
import type { TreeNode } from "@/lib/github";
import { getCategoryColor } from "@/lib/categoryColor";
import { humanize } from "@/lib/humanize";

type ChipColor = ReturnType<typeof getCategoryColor>;

function NodeItem({
  node,
  activePath,
  color,
}: {
  node: TreeNode;
  activePath: string;
  color: ChipColor;
}) {
  if (node.type === "page") {
    const href = `/${node.path.replace(/\.md$/i, "")}`;
    const isActive = href === activePath;
    return (
      <li>
        <Link
          href={href}
          className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
            isActive
              ? "bg-blue-50 font-medium text-blue-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <FileText className="size-3.5 shrink-0 text-gray-400" />
          <span className="truncate">{humanize(node.name)}</span>
        </Link>
      </li>
    );
  }

  return (
    <li>
      <details open className="group">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
          <ChevronRight className="size-3.5 shrink-0 text-gray-400 transition-transform group-open:rotate-90" />
          <span className={`flex size-5 shrink-0 items-center justify-center rounded-md ${color.chipBg} ${color.chipText}`}>
            <Folder className="size-3" />
          </span>
          <span className="truncate">{humanize(node.name)}</span>
        </summary>
        <ul className="mt-0.5 ml-3.5 space-y-0.5 border-l border-gray-100 pl-3">
          {node.children.map((child) => (
            <NodeItem key={child.path} node={child} activePath={activePath} color={color} />
          ))}
        </ul>
      </details>
    </li>
  );
}

export function CategoryTree({ tree }: { tree: TreeNode[] }) {
  const activePath = usePathname();
  return (
    <nav>
      <ul className="space-y-0.5">
        {tree.map((node) => (
          <NodeItem key={node.path} node={node} activePath={activePath} color={getCategoryColor(node.name)} />
        ))}
      </ul>
    </nav>
  );
}
