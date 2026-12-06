"use client";

import { Highlight, themes } from "prism-react-renderer";
import { RiCheckLine, RiFileCopyLine } from "react-icons/ri";
import { Button } from "@/components/Button";
import { useCopy } from "./useCopy";

type CodeBlockProps = {
  code: string;
  language: string;
};

const languageNames: Record<string, string> = {
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  py: "Python",
  python: "Python",
  sh: "Shell",
  bash: "Bash",
  html: "HTML",
  css: "CSS",
  json: "JSON",
  sql: "SQL",
};

export function languageLabel(language: string) {
  if (!language) return "Code";
  return languageNames[language.toLowerCase()] ?? language;
}

// Design: "code" block, grey header with the language and "Copy code".
// Loaded on demand (see Markdown.tsx) because the highlighter is the heaviest dependency.
export default function CodeBlock({ code, language }: CodeBlockProps) {
  const { copied, copy } = useCopy();

  return (
    <div className="my-3 flex flex-col gap-6 rounded-lg border border-neutral-200 bg-gray-50 p-4">
      <div className="flex items-center justify-between gap-6 rounded bg-gray-200 px-4 py-2">
        <span className="text-sm font-semibold text-neutral-600">{languageLabel(language)}</span>
        <Button
          variant="linkGray"
          size="sm"
          onClick={() => copy(code)}
          icon={
            copied ? (
              <RiCheckLine className="size-5" aria-hidden />
            ) : (
              <RiFileCopyLine className="size-5" aria-hidden />
            )
          }
        >
          {copied ? "Copied!" : "Copy code"}
        </Button>
      </div>
      <Highlight code={code} language={language || "text"} theme={themes.github}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="font-mono text-sm whitespace-pre-wrap [overflow-wrap:anywhere]">
            <code>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  );
}
