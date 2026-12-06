// Browser storage can be missing or throw (private mode, blocked storage),
// so every access is guarded.

type StorageKind = "local" | "session";

function store(kind: StorageKind): Storage | null {
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function readItem(kind: StorageKind, key: string): string | null {
  try {
    return store(kind)?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function writeItem(kind: StorageKind, key: string, value: string | null) {
  try {
    const s = store(kind);
    if (value === null) s?.removeItem(key);
    else s?.setItem(key, value);
  } catch {
    // Storage full or blocked: keep working in memory.
  }
}

export const STORAGE_KEYS = {
  /** Guest chats only last for the browser session (guest mode). */
  chats: "chat-ai:chats",
  /** The visitor's OpenAI API key, kept on this device. */
  apiKey: "chat-ai:openai-key",
} as const;
