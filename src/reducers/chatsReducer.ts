import { visibleThread } from "@/lib/tree";
import type { Chat, Feedback, Message } from "@/lib/types";

export type ChatsState = {
  chats: Record<string, Chat>;
  /** False until chats have been read from browser storage. */
  hydrated: boolean;
  /** True if stored chats could not be read. */
  loadError: boolean;
};

export const initialChatsState: ChatsState = { chats: {}, hydrated: false, loadError: false };

export type ChatsAction =
  | { type: "hydrate"; chats: Record<string, Chat> }
  | { type: "loadFailed" }
  | { type: "reset" }
  | { type: "createChat"; chatId: string; now: number }
  | {
      type: "addUserMessage";
      chatId: string;
      userId: string;
      assistantId: string;
      content: string;
      now: number;
    }
  | { type: "regenerate"; chatId: string; replyId: string; newId: string; now: number }
  | { type: "appendDelta"; chatId: string; messageId: string; delta: string }
  | { type: "finish"; chatId: string; messageId: string }
  | { type: "fail"; chatId: string; messageId: string }
  | { type: "selectVersion"; chatId: string; messageId: string }
  | { type: "rate"; chatId: string; messageId: string; rating: "up" | "down" | undefined }
  | { type: "setFeedback"; chatId: string; messageId: string; feedback: Feedback }
  | { type: "setTitle"; chatId: string; title: string };

function newMessage(
  id: string,
  parentId: string | null,
  role: Message["role"],
  content: string,
  now: number,
): Message {
  return {
    id,
    parentId,
    role,
    content,
    status: role === "user" ? "done" : "pending",
    childIds: [],
    activeChildId: null,
    createdAt: now,
  };
}

/** Returns a copy of the chat with one message replaced. */
function updateMessage(chat: Chat, id: string, update: Partial<Message>): Chat {
  const message = chat.messages[id];
  if (!message) return chat;
  return { ...chat, messages: { ...chat.messages, [id]: { ...message, ...update } } };
}

/** Adds `child` under `parentId` (or as the root) and makes it the active branch. */
function attach(chat: Chat, parentId: string | null, child: Message): Chat {
  const messages = { ...chat.messages, [child.id]: child };
  if (parentId) {
    const parent = messages[parentId];
    messages[parentId] = {
      ...parent,
      childIds: [...parent.childIds, child.id],
      activeChildId: child.id,
    };
    return { ...chat, messages };
  }
  return { ...chat, messages, rootId: child.id };
}

function chatReducer(chat: Chat, action: ChatsAction): Chat {
  switch (action.type) {
    case "addUserMessage": {
      const thread = visibleThread(chat);
      const parentId = thread.at(-1)?.id ?? null;
      const user = newMessage(action.userId, parentId, "user", action.content, action.now);
      const reply = newMessage(action.assistantId, user.id, "assistant", "", action.now);
      return { ...attach(attach(chat, parentId, user), user.id, reply), updatedAt: action.now };
    }
    case "regenerate": {
      const parentId = chat.messages[action.replyId]?.parentId;
      if (!parentId) return chat;
      const reply = newMessage(action.newId, parentId, "assistant", "", action.now);
      return { ...attach(chat, parentId, reply), updatedAt: action.now };
    }
    case "appendDelta": {
      const message = chat.messages[action.messageId];
      if (!message) return chat;
      return updateMessage(chat, action.messageId, {
        content: message.content + action.delta,
        status: "streaming",
      });
    }
    case "finish":
      return updateMessage(chat, action.messageId, { status: "done" });
    case "fail":
      return updateMessage(chat, action.messageId, { status: "error" });
    case "selectVersion": {
      const parentId = chat.messages[action.messageId]?.parentId;
      if (!parentId) return chat;
      return updateMessage(chat, parentId, { activeChildId: action.messageId });
    }
    case "rate":
      return updateMessage(chat, action.messageId, { rating: action.rating });
    case "setFeedback":
      return updateMessage(chat, action.messageId, { feedback: action.feedback });
    case "setTitle":
      return { ...chat, title: action.title };
    default:
      return chat;
  }
}

export function chatsReducer(state: ChatsState, action: ChatsAction): ChatsState {
  switch (action.type) {
    case "hydrate":
      return { chats: action.chats, hydrated: true, loadError: false };
    case "loadFailed":
      return { chats: {}, hydrated: true, loadError: true };
    case "reset":
      return { chats: {}, hydrated: true, loadError: false };
    case "createChat": {
      const chat: Chat = {
        id: action.chatId,
        title: null,
        createdAt: action.now,
        updatedAt: action.now,
        rootId: null,
        messages: {},
      };
      return { ...state, chats: { ...state.chats, [chat.id]: chat } };
    }
    default: {
      const chat = state.chats[action.chatId];
      if (!chat) return state;
      const next = chatReducer(chat, action);
      return next === chat ? state : { ...state, chats: { ...state.chats, [chat.id]: next } };
    }
  }
}
