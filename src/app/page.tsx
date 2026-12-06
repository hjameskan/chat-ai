"use client";

import { useRouter } from "next/navigation";
import { useChats } from "@/context/ChatsContext";
import { Composer } from "@/features/chat/Composer";
import { ComposerBar } from "@/features/chat/ComposerBar";
import { WelcomeScreen } from "@/features/welcome/WelcomeScreen";

/** The "Ongoing prompt": a new chat that starts on the first message. */
export default function NewChatPage() {
  const router = useRouter();
  const { sendMessage } = useChats();

  function send(text: string, restore?: () => void) {
    sendMessage(text, {
      onSent: (chatId) => router.push(`/c/?id=${chatId}`),
      onCancel: restore,
    });
  }

  return (
    <>
      <div className="pb-10">
        <WelcomeScreen onSelectPrompt={(prompt) => send(prompt)} />
      </div>
      <ComposerBar>
        <Composer onSend={send} />
      </ComposerBar>
    </>
  );
}
