"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { useToast } from "@/components/Toast";
import { useChats } from "@/context/ChatsContext";
import { ACCOUNTS_PLACEHOLDER } from "@/features/sidebar/GuestCard";

/**
 * Guests lose their chats when they leave. Two cases:
 * - Following a link out of the app in this tab shows the design's
 *   "Save your chat history?" popup.
 * - Closing or reloading the tab can only show the browser's own warning:
 *   browsers don't allow a custom popup there.
 */
export function LeaveWarning() {
  const { state } = useChats();
  const { showToast } = useToast();
  const [leavingTo, setLeavingTo] = useState<string | null>(null);
  // Set after "Leave anyway" so the browser's warning doesn't ask a second time.
  const confirmedLeave = useRef(false);
  const hasChats = Object.values(state.chats).some((chat) => chat.rootId);

  useEffect(() => {
    if (!hasChats) return;

    function onBeforeUnload(event: BeforeUnloadEvent) {
      if (!confirmedLeave.current) event.preventDefault();
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return; // opens elsewhere: nothing is lost
      const url = new URL(link.href, window.location.href);
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const insideApp =
        url.origin === window.location.origin && url.pathname.startsWith(`${basePath}/`);
      if (insideApp) return;
      event.preventDefault();
      setLeavingTo(url.href);
    }

    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [hasChats]);

  function placeholder() {
    setLeavingTo(null);
    showToast(ACCOUNTS_PLACEHOLDER);
  }

  return (
    <Modal
      open={leavingTo !== null}
      onClose={() => setLeavingTo(null)}
      title="Save your chat history?"
      description="Your chat history will be lost. Sign in or create an account to keep your data."
    >
      <div className="flex flex-col gap-3">
        <div className="flex gap-3 [&>*]:flex-1">
          <Button variant="secondary" size="lg" onClick={placeholder}>
            Create account
          </Button>
          <Button size="lg" onClick={placeholder}>
            Sign in
          </Button>
        </div>
        <Button
          variant="link"
          size="lg"
          onClick={() => {
            const href = leavingTo;
            setLeavingTo(null);
            if (href) {
              confirmedLeave.current = true;
              window.location.assign(href);
            }
          }}
        >
          Leave anyway
        </Button>
      </div>
    </Modal>
  );
}
