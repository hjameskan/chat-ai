"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/components/Toast";
import { copyText } from "@/lib/clipboard";

const COPIED_MS = 2000;

/** Copies text and reports `copied` for a moment, or shows a toast if copying fails. */
export function useCopy() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy(text: string) {
    if (await copyText(text)) setCopied(true);
    else showToast("Couldn't copy. Please try again.");
  }

  return { copied, copy };
}
