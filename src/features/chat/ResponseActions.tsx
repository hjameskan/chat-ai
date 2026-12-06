"use client";

import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiCheckLine,
  RiFileCopyLine,
  RiSparkling2Line,
  RiThumbDownFill,
  RiThumbDownLine,
  RiThumbUpFill,
  RiThumbUpLine,
} from "react-icons/ri";
import { Button } from "@/components/Button";
import { Tooltip } from "@/components/Tooltip";
import { useCopy } from "./useCopy";

type ResponseActionsProps = {
  content: string;
  rating?: "up" | "down";
  version: { index: number; count: number };
  /** Hides rating, copy and version controls (e.g. for a failed reply). */
  regenerateOnly?: boolean;
  disabled?: boolean;
  onRate: (rating: "up" | "down" | undefined) => void;
  onPrevious: () => void;
  onNext: () => void;
  onRegenerate: () => void;
};

const icon = "size-5";

// Design: "action", version switcher and thumbs on the left, copy and Regenerate on the right.
export function ResponseActions({
  content,
  rating,
  version,
  regenerateOnly = false,
  disabled = false,
  onRate,
  onPrevious,
  onNext,
  onRegenerate,
}: ResponseActionsProps) {
  const { copied, copy } = useCopy();

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {!regenerateOnly && (
        <div className="flex items-center gap-4">
          {version.count > 1 && (
            <div className="flex items-center gap-1 text-sm font-medium text-neutral-600">
              <Button
                variant="linkGray"
                aria-label="Previous response"
                disabled={disabled || version.index === 1}
                icon={<RiArrowLeftSLine className={icon} aria-hidden />}
                onClick={onPrevious}
              />
              <span aria-label={`Response ${version.index} of ${version.count}`}>
                {version.index}/{version.count}
              </span>
              <Button
                variant="linkGray"
                aria-label="Next response"
                disabled={disabled || version.index === version.count}
                icon={<RiArrowRightSLine className={icon} aria-hidden />}
                onClick={onNext}
              />
            </div>
          )}
          <Button
            variant="linkGray"
            aria-label="Good response"
            aria-pressed={rating === "up"}
            disabled={disabled}
            icon={
              rating === "up" ? (
                <RiThumbUpFill className={`${icon} text-indigo-700`} aria-hidden />
              ) : (
                <RiThumbUpLine className={icon} aria-hidden />
              )
            }
            onClick={() => onRate(rating === "up" ? undefined : "up")}
          />
          <Button
            variant="linkGray"
            aria-label="Bad response"
            aria-pressed={rating === "down"}
            disabled={disabled}
            icon={
              rating === "down" ? (
                <RiThumbDownFill className={`${icon} text-indigo-700`} aria-hidden />
              ) : (
                <RiThumbDownLine className={icon} aria-hidden />
              )
            }
            onClick={() => onRate(rating === "down" ? undefined : "down")}
          />
        </div>
      )}
      <div className="ml-auto flex items-center gap-4">
        {!regenerateOnly && (
          <Tooltip label={copied ? "Copied!" : "Copy response"}>
            <Button
              variant="linkGray"
              aria-label="Copy response"
              disabled={disabled}
              icon={
                copied ? (
                  <RiCheckLine className={icon} aria-hidden />
                ) : (
                  <RiFileCopyLine className={icon} aria-hidden />
                )
              }
              onClick={() => copy(content)}
            />
          </Tooltip>
        )}
        <Button
          variant="link"
          size="sm"
          disabled={disabled}
          icon={<RiSparkling2Line className={icon} aria-hidden />}
          onClick={onRegenerate}
        >
          Regenerate
        </Button>
      </div>
    </div>
  );
}
