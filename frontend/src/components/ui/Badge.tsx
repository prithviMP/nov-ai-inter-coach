import clsx from "clsx";
import type { Difficulty } from "@/lib/api";
import { difficultyLabel } from "@/lib/session-store";

const difficultyStyles: Record<Difficulty, string> = {
  easy: "bg-success-container text-on-success-container",
  medium: "bg-warning-container text-on-warning-container",
  hard: "bg-error-container text-on-error-container",
};

export function DifficultyBadge({
  difficulty,
  className,
}: {
  difficulty: Difficulty;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 font-label text-label-md",
        difficultyStyles[difficulty],
        className,
      )}
    >
      {difficultyLabel(difficulty)}
    </span>
  );
}

export function MetaBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border border-border bg-surface-card px-3 py-1 font-label text-label-md text-on-surface",
        className,
      )}
    >
      {children}
    </span>
  );
}
