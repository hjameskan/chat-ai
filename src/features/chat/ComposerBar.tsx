import type { ReactNode } from "react";

/** Keeps the message box stuck to the bottom of the scrolling page. */
export function ComposerBar({ children }: { children: ReactNode }) {
  return <div className="sticky bottom-0 z-10 mt-auto bg-white pt-2 pb-6">{children}</div>;
}
