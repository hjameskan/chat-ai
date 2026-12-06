// Talks to OpenAI straight from the browser with the visitor's own key.
// Docs: https://platform.openai.com/docs/api-reference/chat

const API_BASE = "https://api.openai.com/v1";

/** One place to change the model. Must support Chat Completions with streaming. */
export const CHAT_MODEL = "gpt-5.4-nano";

const SYSTEM_PROMPT =
  "You are Chat AI, a helpful assistant. Answer in Markdown. " +
  "Put code in fenced code blocks and always name the language after the opening fence.";

export type ChatTurn = { role: "user" | "assistant"; content: string };

export class InvalidApiKeyError extends Error {
  constructor() {
    super("Invalid API key");
    this.name = "InvalidApiKeyError";
  }
}

export class OpenAIRequestError extends Error {
  constructor(public status: number) {
    super(`OpenAI request failed with status ${status}`);
    this.name = "OpenAIRequestError";
  }
}

function headers(apiKey: string) {
  return { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };
}

function check(response: Response) {
  if (response.status === 401) throw new InvalidApiKeyError();
  if (!response.ok) throw new OpenAIRequestError(response.status);
}

/** True if OpenAI accepts the key. Throws on network or server errors. */
export async function validateApiKey(apiKey: string): Promise<boolean> {
  const response = await fetch(`${API_BASE}/models`, { headers: headers(apiKey) });
  if (response.status === 401) return false;
  check(response);
  return true;
}

/** Streams a reply, calling `onDelta` with each new piece of text. */
export async function streamChat({
  apiKey,
  history,
  onDelta,
  signal,
}: {
  apiKey: string;
  history: ChatTurn[];
  onDelta: (text: string) => void;
  signal?: AbortSignal;
}) {
  const response = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST",
    headers: headers(apiKey),
    signal,
    body: JSON.stringify({
      model: CHAT_MODEL,
      stream: true,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
    }),
  });
  check(response);
  if (!response.body) throw new OpenAIRequestError(response.status);

  // Server-sent events: lines of `data: {json}`, ending with `data: [DONE]`.
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      const data = line.trim();
      if (!data.startsWith("data:")) continue;
      const payload = data.slice(5).trim();
      if (payload === "[DONE]") return;
      const delta = JSON.parse(payload).choices?.[0]?.delta?.content;
      if (delta) onDelta(delta);
    }
  }
}

/** A short title for the sidebar, from the first exchange. */
export async function generateTitle(apiKey: string, prompt: string, reply: string) {
  const response = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST",
    headers: headers(apiKey),
    body: JSON.stringify({
      model: CHAT_MODEL,
      messages: [
        {
          role: "system",
          content:
            "Write a title of at most 6 words for this conversation. " +
            "Reply with the title only: no quotes and no full stop.",
        },
        { role: "user", content: `User: ${prompt}\n\nAssistant: ${reply.slice(0, 1000)}` },
      ],
    }),
  });
  check(response);
  const json = await response.json();
  const title: string = json.choices?.[0]?.message?.content ?? "";
  return title.trim().replace(/^["']|["'.]$/g, "");
}
