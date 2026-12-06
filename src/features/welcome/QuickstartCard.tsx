import type { ReactNode } from "react";

type QuickstartCardProps = {
  icon: ReactNode;
  iconClassName: string;
  title: string;
  description: string;
  onSelect: () => void;
};

// Design: "USP-card".
export function QuickstartCard({
  icon,
  iconClassName,
  title,
  description,
  onSelect,
}: QuickstartCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex flex-col items-start gap-6 rounded-lg border border-neutral-200 bg-white p-4 text-left transition-colors hover:bg-neutral-50 focus-visible:focus-ring"
    >
      <span
        className={`flex size-10 items-center justify-center rounded-lg [&>svg]:size-6 ${iconClassName}`}
        aria-hidden
      >
        {icon}
      </span>
      <span className="flex max-w-[134px] flex-col gap-2">
        <span className="text-sm font-semibold text-neutral-900">{title}</span>
        <span className="text-xs text-neutral-600">{description}</span>
      </span>
    </button>
  );
}
