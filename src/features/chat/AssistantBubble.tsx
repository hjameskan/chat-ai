"use client";

import { useState } from "react";
import { ToastMessage } from "@/components/Toast";
import type { Feedback, Message } from "@/lib/types";
import { Avatar } from "./Avatar";
import { FeedbackPrompt } from "./FeedbackPrompt";
import { Markdown } from "./Markdown";
import { ResponseActions } from "./ResponseActions";
import { TypingDots } from "./TypingDots";
import { useTypewriter } from "./useTypewriter";

export const ERROR_MESSAGE = "An error occurred. Please try again.";

type AssistantBubbleProps = {
  message: Message;
  version: { index: number; count: number; siblings: string[] };
  /** True while any reply in this chat is being written. */
  busy: boolean;
  onRate: (rating: "up" | "down" | undefined) => void;
  onFeedback: (feedback: Feedback) => void;
  onSelectVersion: (messageId: string) => void;
  onRegenerate: () => void;
};

export function AssistantBubble({
  message,
  version,
  busy,
  onRate,
  onFeedback,
  onSelectVersion,
  onRegenerate,
}: AssistantBubbleProps) {
  // Only replies written during this visit animate; history shows in full.
  const [animate] = useState(message.status === "pending" || message.status === "streaming");
  const { text, typing } = useTypewriter(message.content, animate);
  const writing = message.status === "pending" || message.status === "streaming" || typing;
  const showFeedback =
    version.count > 1 && version.index === version.count && !message.feedback && !writing;

  return (
    <article
      aria-label="Chat AI reply"
      aria-busy={writing}
      className="flex w-full flex-col gap-3 rounded-lg border border-neutral-200 bg-white p-3 lg:w-[528px] lg:max-w-full"
    >
      <div className="flex items-start gap-3">
        <Avatar />
        <div className="min-w-0 flex-1 pt-1.5">
          {message.status === "error" ? (
            <ToastMessage>{ERROR_MESSAGE}</ToastMessage>
          ) : message.status === "pending" && !text ? (
            <TypingDots />
          ) : (
            <Markdown text={text} />
          )}
        </div>
      </div>
      {(message.status === "done" || message.status === "error") && !typing && (
        <ResponseActions
          content={message.content}
          rating={message.rating}
          version={version}
          regenerateOnly={message.status === "error"}
          disabled={busy}
          onRate={onRate}
          onPrevious={() => onSelectVersion(version.siblings[version.index - 2])}
          onNext={() => onSelectVersion(version.siblings[version.index])}
          onRegenerate={onRegenerate}
        />
      )}
      {showFeedback && <FeedbackPrompt onAnswer={onFeedback} />}
    </article>
  );
}
