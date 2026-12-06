"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { RiCloseLine } from "react-icons/ri";
import { Button } from "./Button";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  /** Card width; the design's popups are 343px (alerts) and 576px (API key). */
  size?: "sm" | "lg";
  titleClassName?: string;
  showClose?: boolean;
};

// Uses the native <dialog> so the browser handles focus trapping, Esc and the
// inert background. Overlay and card follow the design's "Modal, Popup".
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = "sm",
  titleClassName = "text-lg",
  showClose = true,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // The card's content sits in an inner wrapper, so only backdrop clicks
        // land on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose();
      }}
      className={
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-lg bg-white p-0 text-neutral-900 shadow-xl " +
        "backdrop:bg-neutral-950/70 " +
        (size === "lg" ? "max-w-xl" : "max-w-[343px]")
      }
    >
      <div className="p-6">
        <div className={`flex flex-col ${size === "lg" ? "gap-2" : "gap-1"}`}>
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className={`font-semibold ${titleClassName}`}>
              {title}
            </h2>
            {showClose && (
              <Button
                variant="linkGray"
                aria-label="Close"
                icon={<RiCloseLine className="size-6" aria-hidden />}
                onClick={onClose}
              />
            )}
          </div>
          {description && (
            <div id={descriptionId} className="text-sm text-neutral-600">
              {description}
            </div>
          )}
        </div>
        {children && <div className={size === "lg" ? "mt-6" : "mt-8"}>{children}</div>}
      </div>
    </dialog>
  );
}
