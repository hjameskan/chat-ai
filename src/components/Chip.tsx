import Link from "next/link";
import type { ReactNode } from "react";

type ChipProps = {
  href: string;
  icon: ReactNode;
  selected?: boolean;
  children: ReactNode;
};

// Design: "Sidebar chips", Selected and Default states.
export function Chip({ href, icon, selected = false, children }: ChipProps) {
  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={
        "flex h-8 items-center gap-3 rounded p-1.5 text-sm font-medium focus-visible:focus-ring " +
        (selected
          ? "bg-neutral-50 text-indigo-700"
          : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900")
      }
    >
      <span className="size-5 shrink-0 [&>svg]:size-5" aria-hidden>
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </Link>
  );
}
