import type { ReactNode } from "react";

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
};

// Design: "Empty state message", used for the "Data Fetch issue" panel.
export function EmptyState({ icon, title, description, actions }: EmptyStateProps) {
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-5 p-6 text-center">
      <span
        className="flex size-12 items-center justify-center rounded-full bg-white text-indigo-700 shadow [&>svg]:size-6"
        aria-hidden
      >
        {icon}
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-medium text-neutral-900">{title}</h2>
        <p className="text-base text-neutral-900">{description}</p>
      </div>
      {actions && <div className="flex w-full gap-3 [&>*]:flex-1">{actions}</div>}
    </div>
  );
}
