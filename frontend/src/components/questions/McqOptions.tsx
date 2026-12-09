"use client";

import clsx from "clsx";
import type { McqOption } from "@/lib/api";

type McqOptionsProps = {
  options: McqOption[];
  selectedOptionId: string | null;
  correctOptionId?: string;
  showResult?: boolean;
  disabled?: boolean;
  onSelect: (optionId: string) => void;
};

export function McqOptions({
  options,
  selectedOptionId,
  correctOptionId,
  showResult = false,
  disabled = false,
  onSelect,
}: McqOptionsProps) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      {options.map((option) => {
        const selected = selectedOptionId === option.id;
        const isCorrect = showResult && option.id === correctOptionId;
        const isWrong = showResult && selected && option.id !== correctOptionId;

        return (
          <button
            key={option.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(option.id)}
            className={clsx(
              "flex w-full items-start gap-3 rounded-md border px-4 py-3 text-left transition-colors",
              isCorrect && "border-success bg-success-container/40 text-on-surface",
              isWrong && "border-error bg-error-container/40 text-on-surface",
              !showResult &&
                selected &&
                "border-primary bg-primary-container/50 text-on-surface",
              !showResult &&
                !selected &&
                "border-border bg-surface-secondary text-on-surface hover:border-primary/50 hover:bg-surface-elevated",
              showResult &&
                !isCorrect &&
                !isWrong &&
                "border-border bg-surface-secondary text-on-surface-muted",
              disabled && "cursor-default",
            )}
          >
            <span
              className={clsx(
                "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-mono-sm",
                selected || isCorrect
                  ? "border-primary bg-primary text-on-primary"
                  : "border-border text-on-surface-muted",
              )}
            >
              {option.id}
            </span>
            <span className="font-body text-body-md">{option.text}</span>
          </button>
        );
      })}
    </div>
  );
}
