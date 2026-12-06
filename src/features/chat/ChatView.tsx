"use client";

import { useChats } from "@/context/ChatsContext";
import { versionInfo, visibleThread } from "@/lib/tree";
import type { Chat } from "@/lib/types";
import { AssistantBubble } from "./AssistantBubble";
import { Composer } from "./Composer";
import { ComposerBar } from "./ComposerBar";
import { JumpToBottom } from "./JumpToBottom";
import { UserBubble } from "./UserBubble";
import { useStickToBottom } from "./useStickToBottom";

export function ChatView({ chat }: { chat: Chat }) {
  const { dispatch, sendMessage, regenerate } = useChats();
  const thread = visibleThread(chat);
  const last = thread.at(-1);
  const busy = last?.status === "pending" || last?.status === "streaming";

  const lastUserId = thread.findLast((m) => m.role === "user")?.id ?? "";
  const { contentRef, atBottom, jumpToBottom } = useStickToBottom(`${chat.id}:${lastUserId}`);

  // Screen readers hear a reply once it's finished, not every streamed word.
  const announcement =
    last?.role === "assistant" && last.status === "done"
      ? `Chat AI replied: ${last.content.slice(0, 300)}`
      : "";

  return (
    <>
      <h1 className="sr-only">{chat.title ?? "Chat"}</h1>
      <div ref={contentRef} className="flex flex-col gap-6 pb-10">
        {thread.map((message) =>
          message.role === "user" ? (
            <UserBubble key={message.id} content={message.content} />
          ) : (
            <AssistantBubble
              key={message.id}
              message={message}
              version={versionInfo(chat, message.id)}
              busy={busy}
              onRate={(rating) =>
                dispatch({ type: "rate", chatId: chat.id, messageId: message.id, rating })
              }
              onFeedback={(feedback) =>
                dispatch({ type: "setFeedback", chatId: chat.id, messageId: message.id, feedback })
              }
              onSelectVersion={(messageId) =>
                dispatch({ type: "selectVersion", chatId: chat.id, messageId })
              }
              onRegenerate={() => regenerate(chat.id, message.id)}
            />
          ),
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      <ComposerBar>
        <div className="relative">
          {!atBottom && <JumpToBottom onClick={jumpToBottom} />}
          <Composer
            busy={busy}
            onSend={(text, restore) => sendMessage(text, { chatId: chat.id, onCancel: restore })}
          />
        </div>
      </ComposerBar>
    </>
  );
}
