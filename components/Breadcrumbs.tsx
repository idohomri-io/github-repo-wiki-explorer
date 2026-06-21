import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getCategoryColor } from "@/lib/categoryColor";
import { humanize } from "@/lib/humanize";

export function Breadcrumbs({ slug }: { slug: string[] }) {
  const color = slug.length > 0 ? getCategoryColor(slug[0]) : null;

  return (
    <nav className="flex items-center gap-1.5 text-sm text-gray-500">
      <Link href="/" className="hover:text-gray-900">
        Home
      </Link>
      {slug.map((segment, i) => {
        const href = `/${slug.slice(0, i + 1).join("/")}`;
        const isLast = i === slug.length - 1;
        return (
          <span key={href} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5 text-gray-300" />
            {isLast ? (
              <span className={`font-medium ${color?.chipText ?? "text-gray-900"}`}>{humanize(segment)}</span>
            ) : (
              <Link href={href} className="hover:text-gray-900">
                {humanize(segment)}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
