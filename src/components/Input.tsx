import { useId, type InputHTMLAttributes, type ReactNode } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  /** Shown inside the field on the right, e.g. a help icon. */
  trailing?: ReactNode;
};

// Design: "Input field", same states as the message box, single line, 40px tall.
export function Input({
  label,
  hideLabel = false,
  hint,
  error,
  trailing,
  className = "",
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className={hideLabel ? "sr-only" : "text-sm font-medium text-neutral-700"}
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={
            "block h-10 w-full rounded-lg border bg-neutral-50 px-3.5 text-sm text-neutral-900 " +
            "placeholder:text-neutral-500 focus:outline-none " +
            "disabled:cursor-not-allowed disabled:border-neutral-100 disabled:text-neutral-400 " +
            (trailing ? "pr-9 " : "") +
            (error
              ? "border-red-300 focus:border-focus-error focus:ring-4 focus:ring-focus-error/12"
              : "border-neutral-200 focus:border-focus focus:ring-4 focus:ring-focus/12")
          }
          {...props}
        />
        {trailing && (
          <span className="absolute inset-y-0 right-3.5 flex items-center">{trailing}</span>
        )}
      </div>
      {message && (
        <p id={messageId} className={`text-sm ${error ? "text-red-600" : "text-neutral-500"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
