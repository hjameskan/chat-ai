import { RiCloseLine, RiEqualLine, RiThumbDownLine, RiThumbUpLine } from "react-icons/ri";
import { Button } from "@/components/Button";
import type { Feedback } from "@/lib/types";

type FeedbackPromptProps = {
  onAnswer: (feedback: Feedback) => void;
};

// Shown under a regenerated reply.
export function FeedbackPrompt({ onAnswer }: FeedbackPromptProps) {
  const options = [
    { value: "better" as const, label: "Better", icon: RiThumbUpLine },
    { value: "worse" as const, label: "Worse", icon: RiThumbDownLine },
    { value: "same" as const, label: "Same", icon: RiEqualLine },
  ];

  return (
    <div
      role="group"
      aria-labelledby="feedback-title"
      className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-3"
    >
      <div className="flex items-center justify-between gap-4">
        <p id="feedback-title" className="text-sm font-medium text-neutral-900">
          How is the response?
        </p>
        <Button
          variant="linkGray"
          aria-label="Dismiss"
          icon={<RiCloseLine className="size-5" aria-hidden />}
          onClick={() => onAnswer("dismissed")}
        />
      </div>
      <div className="flex flex-wrap gap-4">
        {options.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            variant="linkGray"
            size="sm"
            icon={<Icon className="size-5" aria-hidden />}
            onClick={() => onAnswer(value)}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
