import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { resolveHref, stripFrontmatter } from "@/lib/markdown";

export function MarkdownPage({ filePath, content }: { filePath: string; content: string }) {
  return (
    <article className="prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          a: ({ href, children, node, ...props }) => (
            <a href={href ? resolveHref(filePath, href) : href} {...props}>
              {children}
            </a>
          ),
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          img: ({ src, alt, node, ...props }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={typeof src === "string" ? resolveHref(filePath, src) : src} alt={alt ?? ""} {...props} />
          ),
        }}
      >
        {stripFrontmatter(content)}
      </ReactMarkdown>
    </article>
  );
}
