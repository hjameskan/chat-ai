"use client";

import { useEffect, useRef } from "react";
import { Sidebar } from "./Sidebar";

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
};

// A native modal <dialog>: the browser keeps focus inside it, makes the rest of
// the page inert, closes it on Esc and returns focus to the menu button.
export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      id="mobile-drawer"
      aria-label="Menu"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Clicks on the dimmed area land on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose();
      }}
      className={
        "m-0 h-dvh max-h-none w-80 max-w-full bg-transparent p-0 backdrop:bg-neutral-950/70 lg:hidden"
      }
    >
      {open && <Sidebar onClose={onClose} />}
    </dialog>
  );
}
