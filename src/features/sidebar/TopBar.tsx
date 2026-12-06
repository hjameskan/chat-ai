import { RiMenuFill } from "react-icons/ri";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";

type TopBarProps = {
  menuOpen: boolean;
  onOpenMenu: () => void;
};

export function TopBar({ menuOpen, onOpenMenu }: TopBarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-3 md:px-8 lg:hidden">
      <Logo />
      <Button
        variant="linkGray"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-drawer"
        icon={<RiMenuFill className="size-6" aria-hidden />}
        onClick={onOpenMenu}
        className="text-neutral-900"
      />
    </header>
  );
}
