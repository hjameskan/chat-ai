import type { ButtonHTMLAttributes, ReactNode } from "react";

// Variants, sizes and states follow the design's "Buttons" component.
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "link" | "linkGray";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg font-medium transition-colors " +
  "focus-visible:focus-ring disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-700 text-white shadow hover:bg-indigo-800 focus-visible:bg-indigo-800 " +
    "disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none",
  secondary:
    "border border-transparent bg-white text-neutral-900 shadow " +
    "hover:border-neutral-200 hover:bg-neutral-50 hover:text-neutral-950 " +
    "focus-visible:border-neutral-200 focus-visible:bg-neutral-50 focus-visible:text-neutral-950 " +
    "disabled:border-transparent disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none",
  tertiary:
    "text-indigo-700 hover:bg-neutral-50 focus-visible:bg-neutral-50 " +
    "disabled:bg-transparent disabled:text-neutral-400",
  link: "text-indigo-700 hover:text-indigo-800 focus-visible:text-indigo-800 disabled:text-neutral-400",
  linkGray:
    "text-neutral-600 hover:text-neutral-900 focus-visible:bg-white focus-visible:text-neutral-900 " +
    "disabled:text-neutral-400",
};

const sizes: Record<ButtonSize, { box: string; iconOnly: string; text: string; gap: string }> = {
  sm: { box: "h-9 px-3", iconOnly: "size-9", text: "text-sm", gap: "gap-1" },
  md: { box: "h-10 px-3.5", iconOnly: "size-10", text: "text-sm", gap: "gap-1" },
  lg: { box: "h-11 px-4", iconOnly: "size-11", text: "text-base", gap: "gap-1.5" },
};

type ClassOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  className?: string;
};

/** Classes for anything that should look like a button (e.g. a `<Link>`). */
export function buttonClasses({
  variant = "primary",
  size = "md",
  iconOnly = false,
  className = "",
}: ClassOptions = {}) {
  const s = sizes[size];
  // Link variants have no box: they size to their content.
  const isLink = variant === "link" || variant === "linkGray";
  const box = isLink ? "" : iconOnly ? s.iconOnly : s.box;
  return `${base} ${variants[variant]} ${box} ${s.text} ${s.gap} ${className}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  Omit<ClassOptions, "iconOnly"> & {
    icon?: ReactNode;
  };

export function Button({
  variant,
  size,
  icon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  // Icon-only buttons must be given an aria-label by the caller.
  const iconOnly = !children;
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, iconOnly, className })}
      {...props}
    >
      {icon}
      {children && <span className="px-0.5">{children}</span>}
    </button>
  );
}
