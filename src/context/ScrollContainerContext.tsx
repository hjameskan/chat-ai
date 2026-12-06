"use client";

import { createContext, useContext, type RefObject } from "react";

/** The app's scrolling <main>, so chat screens can follow new messages. */
export const ScrollContainerContext = createContext<RefObject<HTMLElement | null> | null>(null);

export function useScrollContainer() {
  const ref = useContext(ScrollContainerContext);
  if (!ref) throw new Error("useScrollContainer must be used inside the app shell.");
  return ref;
}
