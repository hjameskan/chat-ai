"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { RiFileList2Line, RiFlashlightLine } from "react-icons/ri";
import { Chip } from "@/components/Chip";
import { useChats } from "@/context/ChatsContext";
import { chatLabel } from "@/lib/tree";

type HistoryListProps = {
  onNavigate?: () => void;
};

export function HistoryList(props: HistoryListProps) {
  // Reading the URL needs a Suspense boundary in a static export.
  return (
    <Suspense fallback={<History {...props} currentId={null} onHome={false} />}>
      <HistoryWithUrl {...props} />
    </Suspense>
  );
}

function HistoryWithUrl(props: HistoryListProps) {
  const pathname = usePathname();
  const id = useSearchParams().get("id");
  return (
    <History {...props} currentId={pathname === "/c/" ? id : null} onHome={pathname === "/"} />
  );
}

function History({
  onNavigate,
  currentId,
  onHome,
}: HistoryListProps & { currentId: string | null; onHome: boolean }) {
  const { state } = useChats();
  // Newest activity first.
  const chats = Object.values(state.chats)
    .filter((chat) => chat.rootId)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <nav aria-label="Chats" className="flex flex-col gap-3">
      <div onClick={onNavigate}>
        <Chip href="/" icon={<RiFlashlightLine />} selected={onHome}>
          Ongoing prompt
        </Chip>
      </div>
      {chats.length > 0 && (
        <div className="flex flex-col gap-1">
          <h2 className="px-2 py-1 text-xs font-medium text-neutral-600">Past</h2>
          <ul className="flex flex-col gap-1">
            {chats.map((chat) => (
              <li key={chat.id} onClick={onNavigate}>
                <Chip
                  href={`/c/?id=${chat.id}`}
                  icon={<RiFileList2Line />}
                  selected={chat.id === currentId}
                >
                  {chatLabel(chat)}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
