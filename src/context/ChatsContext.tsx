"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from "react";
import { useApiKey } from "@/context/ApiKeyContext";
import { generateTitle, InvalidApiKeyError, streamChat } from "@/lib/openai";
import { readItem, STORAGE_KEYS, writeItem } from "@/lib/storage";
import { historyBefore } from "@/lib/tree";
import type { Chat } from "@/lib/types";
import {
  chatsReducer,
  initialChatsState,
  type ChatsAction,
  type ChatsState,
} from "@/reducers/chatsReducer";

type SendOptions = {
  /** Existing chat to continue; a new chat is created when omitted. */
  chatId?: string;
  /** Called once the message is added, with the chat it went into. */
  onSent?: (chatId: string) => void;
  /** Called if the visitor cancels the API key popup instead. */
  onCancel?: () => void;
};

type ChatsContextValue = {
  state: ChatsState;
  dispatch: Dispatch<ChatsAction>;
  sendMessage: (text: string, options?: SendOptions) => void;
  regenerate: (chatId: string, replyId: string) => void;
  /** Clears stored chats, e.g. after they failed to load. */
  resetChats: () => void;
};

const ChatsContext = createContext<ChatsContextValue | null>(null);

function isChatMap(value: unknown): value is Record<string, Chat> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every(
      (chat) => typeof chat?.id === "string" && typeof chat?.messages === "object",
    )
  );
}

/** Replies that were mid-stream when the page closed can't resume: mark them failed. */
function settleUnfinished(chats: Record<string, Chat>) {
  for (const chat of Object.values(chats)) {
    for (const message of Object.values(chat.messages)) {
      if (message.status === "pending" || message.status === "streaming") message.status = "error";
    }
  }
  return chats;
}

export function ChatsProvider({ children }: { children: ReactNode }) {
  const [state, rawDispatch] = useReducer(chatsReducer, initialChatsState);
  const { withApiKey, rejectApiKey } = useApiKey();
  // Async callbacks (streaming, titles) need the latest chats right away, not
  // after the next render, so a ref is updated with the same reducer on every dispatch.
  const stateRef = useRef(initialChatsState);
  const dispatch = useCallback((action: ChatsAction) => {
    stateRef.current = chatsReducer(stateRef.current, action);
    rawDispatch(action);
  }, []);

  useEffect(() => {
    const raw = readItem("session", STORAGE_KEYS.chats);
    if (!raw) {
      dispatch({ type: "hydrate", chats: {} });
      return;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!isChatMap(parsed)) throw new Error("Unexpected chat data");
      dispatch({ type: "hydrate", chats: settleUnfinished(parsed) });
    } catch {
      dispatch({ type: "loadFailed" });
    }
  }, [dispatch]);

  useEffect(() => {
    if (state.hydrated && !state.loadError) {
      writeItem("session", STORAGE_KEYS.chats, JSON.stringify(state.chats));
    }
  }, [state]);

  // Lets a reply retry itself after the visitor enters a new key.
  const streamReplyRef = useRef<(apiKey: string, chatId: string, replyId: string) => void>(
    () => {},
  );

  const streamReply = useCallback(
    async (apiKey: string, chatId: string, replyId: string) => {
      const chat = stateRef.current.chats[chatId];
      const history = chat
        ? historyBefore(chat, replyId).map(({ role, content }) => ({ role, content }))
        : [];
      try {
        await streamChat({
          apiKey,
          history,
          onDelta: (delta) => dispatch({ type: "appendDelta", chatId, messageId: replyId, delta }),
        });
        dispatch({ type: "finish", chatId, messageId: replyId });
      } catch (error) {
        dispatch({ type: "fail", chatId, messageId: replyId });
        if (error instanceof InvalidApiKeyError) {
          rejectApiKey((newKey) => {
            const retryId = crypto.randomUUID();
            dispatch({ type: "regenerate", chatId, replyId, newId: retryId, now: Date.now() });
            streamReplyRef.current(newKey, chatId, retryId);
          });
        }
        return;
      }

      // Name the chat after its first exchange.
      const finished = stateRef.current.chats[chatId];
      if (finished && !finished.title) {
        const prompt = history.find((turn) => turn.role === "user")?.content ?? "";
        const reply = finished.messages[replyId]?.content ?? "";
        try {
          const title = await generateTitle(apiKey, prompt, reply);
          if (title) dispatch({ type: "setTitle", chatId, title });
        } catch {
          // Keep showing the first prompt as the label.
        }
      }
    },
    [dispatch, rejectApiKey],
  );
  useEffect(() => {
    streamReplyRef.current = (apiKey, chatId, replyId) => void streamReply(apiKey, chatId, replyId);
  }, [streamReply]);

  const sendMessage = useCallback(
    (text: string, { chatId, onSent, onCancel }: SendOptions = {}) => {
      withApiKey((apiKey) => {
        const now = Date.now();
        const id = chatId ?? crypto.randomUUID();
        if (!chatId) dispatch({ type: "createChat", chatId: id, now });
        const userId = crypto.randomUUID();
        const assistantId = crypto.randomUUID();
        dispatch({ type: "addUserMessage", chatId: id, userId, assistantId, content: text, now });
        onSent?.(id);
        void streamReply(apiKey, id, assistantId);
      }, onCancel);
    },
    [dispatch, withApiKey, streamReply],
  );

  const regenerate = useCallback(
    (chatId: string, replyId: string) => {
      withApiKey((apiKey) => {
        const newId = crypto.randomUUID();
        dispatch({ type: "regenerate", chatId, replyId, newId, now: Date.now() });
        void streamReply(apiKey, chatId, newId);
      });
    },
    [dispatch, withApiKey, streamReply],
  );

  const resetChats = useCallback(() => {
    writeItem("session", STORAGE_KEYS.chats, null);
    dispatch({ type: "reset" });
  }, [dispatch]);

  const value = useMemo(
    () => ({ state, dispatch, sendMessage, regenerate, resetChats }),
    [state, dispatch, sendMessage, regenerate, resetChats],
  );

  return <ChatsContext.Provider value={value}>{children}</ChatsContext.Provider>;
}

export function useChats() {
  const context = useContext(ChatsContext);
  if (!context) throw new Error("useChats must be used inside <ChatsProvider>.");
  return context;
}
