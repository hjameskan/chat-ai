import Link from "next/link";
import { RiCloseLine, RiSparkling2Line } from "react-icons/ri";
import { Button, buttonClasses } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { GuestCard } from "./GuestCard";
import { HistoryList } from "./HistoryList";

type SidebarProps = {
  /** Set when the sidebar is the mobile drawer. */
  onClose?: () => void;
};

export function Sidebar({ onClose }: SidebarProps) {
  return (
    <div className="flex h-full flex-col border-r border-neutral-200 bg-white px-4 py-6">
      <div className="flex h-16 shrink-0 items-center justify-between px-1">
        <Logo />
        {onClose && (
          <Button
            variant="linkGray"
            aria-label="Close menu"
            icon={<RiCloseLine className="size-5" aria-hidden />}
            onClick={onClose}
          />
        )}
      </div>

      {/* Only the history scrolls, so the bottom buttons stay put. */}
      <div className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1">
        <HistoryList onNavigate={onClose} />
      </div>

      <div className="flex shrink-0 flex-col gap-4 pt-6">
        <Link
          href="/"
          onClick={onClose}
          className={buttonClasses({ variant: "secondary", className: "justify-start!" })}
        >
          <RiSparkling2Line className="size-5" aria-hidden />
          <span className="px-0.5">Start new chat</span>
        </Link>
        <GuestCard />
      </div>
    </div>
  );
}
