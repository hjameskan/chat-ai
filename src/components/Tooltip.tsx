import type { ReactNode } from "react";

type TooltipProps = {
  label: string;
  children: ReactNode;
};

// Design: "Tooltip" (arrow bottom-centre). Shown on hover and keyboard focus.
// The wrapped control should carry its own accessible name; the tooltip is visual.
export function Tooltip({ label, children }: TooltipProps) {
  return (
    <span className="group/tooltip relative inline-flex">
      {children}
      <span
        aria-hidden
        className={
          "pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap " +
          "rounded-lg bg-neutral-950 px-3 py-2 text-xs font-medium text-white shadow-lg " +
          "opacity-0 transition-opacity group-hover/tooltip:opacity-100 group-has-[:focus-visible]/tooltip:opacity-100 " +
          "after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 " +
          "after:border-x-8 after:border-t-[6px] after:border-x-transparent after:border-t-neutral-950"
        }
      >
        {label}
      </span>
    </span>
  );
}
