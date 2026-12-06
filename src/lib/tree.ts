import type { Chat, Message } from "./types";

/** The messages on screen: follow `activeChildId` down from the root. */
export function visibleThread(chat: Chat): Message[] {
  const thread: Message[] = [];
  let id = chat.rootId;
  while (id) {
    const message = chat.messages[id];
    if (!message) break;
    thread.push(message);
    id = message.activeChildId;
  }
  return thread;
}

/** Messages to send to the model for a reply: the visible path up to (not including) it. */
export function historyBefore(chat: Chat, messageId: string): Message[] {
  const path: Message[] = [];
  let id = chat.messages[messageId]?.parentId ?? null;
  while (id) {
    const message = chat.messages[id];
    if (!message) break;
    path.unshift(message);
    id = message.parentId;
  }
  return path.filter((message) => message.status === "done");
}

/** Position of a reply among its sibling versions, e.g. { index: 2, count: 2 }. */
export function versionInfo(chat: Chat, messageId: string) {
  const parentId = chat.messages[messageId]?.parentId;
  const siblings = parentId ? chat.messages[parentId].childIds : [messageId];
  return { index: siblings.indexOf(messageId) + 1, count: siblings.length, siblings };
}

/** The text shown in the sidebar for a chat. */
export function chatLabel(chat: Chat): string {
  if (chat.title) return chat.title;
  const first = chat.rootId ? chat.messages[chat.rootId]?.content : "";
  return first || "New chat";
}
