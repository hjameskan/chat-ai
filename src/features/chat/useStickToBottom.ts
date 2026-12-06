"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useScrollContainer } from "@/context/ScrollContainerContext";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** How far from the bottom (px) still counts as "at the bottom". */
const THRESHOLD = 100;

/**
 * Keeps the latest message in view while the visitor is at the bottom, and
 * reports when they've scrolled up so "Jump to bottom" can show.
 *
 * Attach `contentRef` to the message list: whenever it grows (new messages, or
 * a reply typing out) the view follows, unless the visitor scrolled away.
 * Changing `resetKey` (opening a chat, sending a message) always jumps down.
 */
export function useStickToBottom(resetKey: string) {
  const containerRef = useScrollContainer();
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [atBottom, setAtBottom] = useState(true);
  const atBottomRef = useRef(true);

  const scrollToBottom = useCallback(
    (smooth: boolean) => {
      const el = containerRef.current;
      if (!el) return;
      el.scrollTo({ top: el.scrollHeight, behavior: smooth && !reducedMotion ? "smooth" : "auto" });
    },
    [containerRef, reducedMotion],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function onScroll() {
      const node = containerRef.current!;
      const near = node.scrollHeight - node.scrollTop - node.clientHeight < THRESHOLD;
      atBottomRef.current = near;
      setAtBottom(near);
    }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [containerRef]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new ResizeObserver(() => {
      if (atBottomRef.current) scrollToBottom(false);
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [scrollToBottom]);

  useLayoutEffect(() => {
    atBottomRef.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when a chat opens or a message is sent
    setAtBottom(true);
    scrollToBottom(false);
  }, [resetKey, scrollToBottom]);

  return { contentRef, atBottom, jumpToBottom: () => scrollToBottom(true) };
}
