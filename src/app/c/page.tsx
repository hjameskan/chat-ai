"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { RiChatOffLine, RiErrorWarningLine } from "react-icons/ri";
import { Button, buttonClasses } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { Loader } from "@/components/Loader";
import { useChats } from "@/context/ChatsContext";
import { ChatView } from "@/features/chat/ChatView";
import { Composer } from "@/features/chat/Composer";
import { ComposerBar } from "@/features/chat/ComposerBar";

// Chats live in the browser, so a static export can't have a page per chat:
// one page reads the chat id from `?id=`.
export default function ChatPage() {
  return (
    <Suspense fallback={<LoadingChats />}>
      <ChatRoute />
    </Suspense>
  );
}

function ChatRoute() {
  const id = useSearchParams().get("id");
  const { state } = useChats();

  if (!state.hydrated) return <LoadingChats />;
  if (state.loadError) return <LoadFailed />;
  const chat = id ? state.chats[id] : undefined;
  if (!chat) return <ChatNotFound />;
  return <ChatView key={chat.id} chat={chat} />;
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 items-center justify-center pb-10">{children}</div>;
}

function LoadingChats() {
  return (
    <>
      <Centered>
        <Loader />
      </Centered>
      <ComposerBar>
        <Composer disabled onSend={() => {}} />
      </ComposerBar>
    </>
  );
}

function LoadFailed() {
  const { resetChats } = useChats();
  const router = useRouter();
  return (
    <Centered>
      <EmptyState
        icon={<RiErrorWarningLine />}
        title="Unexpected error"
        description="We couldn't load your chats. Try again, or start over with a new chat."
        actions={
          <>
            <Button variant="secondary" size="lg" onClick={() => window.location.reload()}>
              Try again
            </Button>
            <Button
              size="lg"
              onClick={() => {
                resetChats();
                router.push("/");
              }}
            >
              Start over
            </Button>
          </>
        }
      />
    </Centered>
  );
}

function ChatNotFound() {
  return (
    <Centered>
      <EmptyState
        icon={<RiChatOffLine />}
        title="Chat not found"
        description="Guest chats are only kept until you close this tab."
        actions={
          <Link href="/" className={buttonClasses({ size: "lg" })}>
            Start new chat
          </Link>
        }
      />
    </Centered>
  );
}
