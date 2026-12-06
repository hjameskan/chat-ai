"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { RiSendPlaneFill } from "react-icons/ri";
import { Button } from "@/components/Button";
import { Textarea } from "@/components/Textarea";

type ComposerProps = {
  /** `restore` puts the text back, e.g. if the visitor cancels the API key popup. */
  onSend: (message: string, restore: () => void) => void;
  /** True while a reply is streaming in: typing is allowed, sending isn't. */
  busy?: boolean;
  /** True while chats are loading. */
  disabled?: boolean;
};

// The message box and Submit button. Submit stays disabled until there is text.
export function Composer({ onSend, busy = false, disabled = false }: ComposerProps) {
  const [message, setMessage] = useState("");
  const canSend = message.trim().length > 0 && !busy && !disabled;

  function send() {
    if (!canSend) return;
    const text = message.trim();
    setMessage("");
    onSend(text, () => setMessage(text));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    send();
  }

  // Enter sends; Shift+Enter adds a new line. Ignore Enter while an IME is composing.
  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex items-end gap-2">
      <Textarea
        label="Message"
        hideLabel
        placeholder="Ask me anything..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        onKeyDown={onKeyDown}
        disabled={disabled}
        className="flex-1"
      />
      {/* Icon-only on mobile, with the "Submit" label from tablet up. */}
      <span className="flex md:hidden">
        <Button
          type="submit"
          disabled={!canSend}
          aria-label="Submit"
          icon={<RiSendPlaneFill className="size-5" aria-hidden />}
        />
      </span>
      <span className="hidden md:flex">
        <Button
          type="submit"
          disabled={!canSend}
          icon={<RiSendPlaneFill className="size-5" aria-hidden />}
        >
          Submit
        </Button>
      </span>
    </form>
  );
}
