import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarShell } from "@/components/SidebarShell";
import { getWikiTree, type TreeNode } from "@/lib/github";
import { appConfig, githubConfig } from "@/lib/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: appConfig.name,
  description: appConfig.description || "A wiki backed by a public GitHub repo",
  icons: {
    icon: "/ghwiki.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let tree: TreeNode[] | null = null;
  let error: string | null = null;
  try {
    tree = await getWikiTree();
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load wiki contents.";
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 lg:flex-row">
        {tree ? (
          <SidebarShell
            tree={tree}
            repoLabel={`${githubConfig.owner}/${githubConfig.repo}`}
            appName={appConfig.name}
            appDescription={appConfig.description}
          />
        ) : (
          <aside className="border-b border-gray-200 bg-white p-4 lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
            <p className="text-sm text-red-600">{error}</p>
          </aside>
        )}
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">{children}</main>
      </body>
    </html>
  );
}
