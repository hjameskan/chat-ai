"use client";

import { useId, useLayoutEffect, useRef, type TextareaHTMLAttributes } from "react";

// Design: "Text area input field", one line is 40px tall; it grows with the text
// up to 128px, then scrolls.
const MAX_HEIGHT = 128;

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
};

export function Textarea({
  label,
  hideLabel = false,
  hint,
  error,
  className = "",
  value,
  id,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;
  const message = error ?? hint;
  const ref = useRef<HTMLTextAreaElement>(null);

  // +2 for the 1px top and bottom border, which scrollHeight leaves out.
  function resize() {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight + 2, MAX_HEIGHT)}px`;
  }

  useLayoutEffect(resize, [value]);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={textareaId}
        className={hideLabel ? "sr-only" : "text-sm font-medium text-neutral-700"}
      >
        {label}
      </label>
      <textarea
        ref={ref}
        id={textareaId}
        rows={1}
        value={value}
        onInput={resize}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={
          "block min-h-10 w-full resize-none rounded-lg border bg-neutral-50 px-3.5 py-[9px] text-sm text-neutral-900 " +
          "placeholder:text-neutral-500 focus:outline-none " +
          "disabled:cursor-not-allowed disabled:border-neutral-100 disabled:text-neutral-400 disabled:placeholder:text-neutral-400 " +
          (error
            ? "border-red-300 focus:border-focus-error focus:ring-4 focus:ring-focus-error/12"
            : "border-neutral-200 focus:border-focus focus:ring-4 focus:ring-focus/12")
        }
        {...props}
      />
      {message && (
        <p id={messageId} className={`text-sm ${error ? "text-red-600" : "text-neutral-500"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
