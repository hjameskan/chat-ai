"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Characters revealed per frame. Speeds up when the reveal falls far behind,
// so a long reply never takes more than about two seconds to catch up.
function stepFor(behind: number) {
  return Math.max(2, Math.ceil(behind / 120));
}

/**
 * Reveals `text` a few characters per frame for the typing animation.
 * Replies loaded from history (`animate` false at first render) show in full.
 */
export function useTypewriter(text: string, animate: boolean) {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(animate ? 0 : text.length);
  const enabled = animate && !reducedMotion;

  useEffect(() => {
    if (!enabled || shown >= text.length) return;
    const frame = requestAnimationFrame(() =>
      setShown((current) => Math.min(text.length, current + stepFor(text.length - current))),
    );
    return () => cancelAnimationFrame(frame);
  }, [enabled, shown, text.length]);

  const visible = enabled ? text.slice(0, shown) : text;
  return { text: visible, typing: enabled && shown < text.length };
}
