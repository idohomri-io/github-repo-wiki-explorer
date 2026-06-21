"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { GitBranch, Menu, X } from "lucide-react";
import { CategoryTree } from "./CategoryTree";
import type { TreeNode } from "@/lib/github";

function SidebarContent({
  tree,
  repoLabel,
  appName,
  appDescription,
}: {
  tree: TreeNode[];
  repoLabel: string;
  appName: string;
  appDescription?: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-gray-200 px-5 py-5">
        <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg">
          <Image src="/ghwiki.png" alt="" width={32} height={32} className="size-full object-cover" />
        </span>
        <div className="min-w-0">
          <Link href="/" className="block truncate text-base font-semibold text-gray-900">
            {appName}
          </Link>
          {appDescription && <p className="truncate text-xs text-gray-500">{appDescription}</p>}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <CategoryTree tree={tree} />
      </div>
      <div className="border-t border-gray-200 px-4 py-3">
        <a
          href={`https://github.com/${repoLabel}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-xs text-gray-500 hover:text-gray-900"
        >
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <GitBranch className="size-3.5 shrink-0" />
          <span className="truncate">Live from {repoLabel}</span>
        </a>
      </div>
    </div>
  );
}

export function SidebarShell({
  tree,
  repoLabel,
  appName,
  appDescription,
}: {
  tree: TreeNode[];
  repoLabel: string;
  appName: string;
  appDescription?: string;
}) {
  const [open, setOpen] = useState(false);

  function closeOnLinkClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  }

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2 truncate text-base font-semibold text-gray-900">
          <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg">
            <Image src="/ghwiki.png" alt="" width={28} height={28} className="size-full object-cover" />
          </span>
          {appName}
        </Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          className="rounded-md p-2 text-gray-600 hover:bg-gray-100"
        >
          <Menu className="size-5" />
        </button>
      </header>

      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-gray-200 bg-white lg:flex">
        <SidebarContent tree={tree} repoLabel={repoLabel} appName={appName} appDescription={appDescription} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-gray-900/30" onClick={() => setOpen(false)} />
          <div
            className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl"
            onClick={closeOnLinkClick}
          >
            <div className="flex justify-end px-3 py-3">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
                className="rounded-md p-2 text-gray-600 hover:bg-gray-100"
              >
                <X className="size-5" />
              </button>
            </div>
            <SidebarContent tree={tree} repoLabel={repoLabel} appName={appName} appDescription={appDescription} />
          </div>
        </div>
      )}
    </>
  );
}
