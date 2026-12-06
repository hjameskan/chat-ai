"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// The highlighter only loads once a reply contains code.
const CodeBlock = dynamic(() => import("./CodeBlock"), {
  loading: () => <pre className="my-3 rounded-lg bg-gray-50 p-4 font-mono text-sm" />,
});

const components: Components = {
  // Fenced code blocks: <pre><code class="language-x">. Unwrap <pre> and render ours.
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, ...props }: ComponentProps<"code">) => {
    const match = /language-([\w+#-]+)/.exec(className ?? "");
    const text = String(children ?? "");
    const isBlock = Boolean(match) || text.includes("\n");
    if (isBlock) return <CodeBlock code={text.replace(/\n$/, "")} language={match?.[1] ?? ""} />;
    return (
      <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[0.9em]" {...props}>
        {children}
      </code>
    );
  },
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-indigo-700 underline hover:text-indigo-800"
    >
      {children}
    </a>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element -- images come from the model's reply
    <img
      src={typeof src === "string" ? src : undefined}
      alt={alt ?? ""}
      loading="lazy"
      className="inline-block h-[100px] w-auto max-w-full rounded border border-neutral-200 object-cover"
    />
  ),
};

/** Renders a reply's Markdown with the app's styles (see `.markdown` in globals.css). */
export function Markdown({ text }: { text: string }) {
  return (
    <div className="markdown text-sm text-neutral-900">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {text}
      </ReactMarkdown>
    </div>
  );
}
