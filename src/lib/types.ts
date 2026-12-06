export type Role = "user" | "assistant";

export type MessageStatus = "pending" | "streaming" | "done" | "error";

export type Feedback = "better" | "worse" | "same" | "dismissed";

/**
 * Messages form a tree so a regenerated reply can keep its own history.
 * A user message's children are alternative assistant replies ("versions");
 * an assistant reply's children are the user messages that followed it.
 * `activeChildId` picks which child is on the visible path.
 */
export type Message = {
  id: string;
  parentId: string | null;
  role: Role;
  content: string;
  status: MessageStatus;
  childIds: string[];
  activeChildId: string | null;
  rating?: "up" | "down";
  feedback?: Feedback;
  createdAt: number;
};

export type Chat = {
  id: string;
  /** Generated after the first reply; null until then. */
  title: string | null;
  createdAt: number;
  updatedAt: number;
  rootId: string | null;
  messages: Record<string, Message>;
};
