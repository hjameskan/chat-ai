import { RiArrowDownLine } from "react-icons/ri";
import { Button } from "@/components/Button";

export function JumpToBottom({ onClick }: { onClick: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-12 flex justify-center">
      <Button
        variant="secondary"
        size="sm"
        className="pointer-events-auto"
        icon={<RiArrowDownLine className="size-5" aria-hidden />}
        onClick={onClick}
      >
        Jump to bottom
      </Button>
    </div>
  );
}
