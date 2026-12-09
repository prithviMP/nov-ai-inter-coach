"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge } from "@/components/ui/Badge";
import {
  formatSubtopic,
  listSessions,
  setActiveSessionId,
  type PracticeSession,
} from "@/lib/session-store";

export default function InterviewsPage() {
  const [sessions, setSessions] = useState<PracticeSession[]>([]);

  useEffect(() => {
    setSessions(listSessions());
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
            My Interview Sessions
          </h1>
          <p className="font-body text-body-md text-on-surface-muted">
            Review past practice sessions and resume in-progress interviews.
          </p>
        </div>
        <Link
          href="/practice"
          className="inline-flex items-center gap-2 rounded-full bg-action-white px-5 py-2.5 text-on-action-white hover:opacity-90"
        >
          <Icon name="add" className="text-[18px]" />
          <span className="font-label text-label-lg">New Session</span>
        </Link>
      </div>

      {sessions.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface-card p-gutter-xl text-center">
          <p className="font-body text-body-md text-on-surface-muted">
            No sessions yet. Start practicing to build your history.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-surface-card">
          <div className="grid grid-cols-12 gap-gutter-md border-b border-border-subtle px-gutter-md py-3 font-label text-label-md text-on-surface-muted">
            <div className="col-span-4">Session</div>
            <div className="col-span-2">Difficulty</div>
            <div className="col-span-2">Questions</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Action</div>
          </div>
          {sessions.map((session) => {
            const completedCount = Object.values(session.answers).filter(
              (answer) => answer.completed,
            ).length;
            return (
              <div
                key={session.id}
                className="grid grid-cols-12 items-center gap-gutter-md border-b border-border-subtle px-gutter-md py-4 last:border-b-0"
              >
                <div className="col-span-4 min-w-0">
                  <div className="truncate font-title text-title-md text-on-surface">
                    {session.categoryLabel ?? session.category.toUpperCase()}
                  </div>
                  <div className="truncate font-body text-body-sm text-on-surface-muted">
                    {formatSubtopic(session.subtopic)} ·{" "}
                    {new Date(session.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="col-span-2">
                  <DifficultyBadge difficulty={session.difficulty} />
                </div>
                <div className="col-span-2 font-mono text-mono-sm tabular-nums text-on-surface">
                  {completedCount}/{session.questions.length}
                </div>
                <div className="col-span-2">
                  <span
                    className={
                      session.status === "completed"
                        ? "inline-flex items-center gap-1.5 rounded-full bg-success-container px-2.5 py-1 font-label text-label-sm text-on-success-container"
                        : "inline-flex items-center gap-1.5 rounded-full bg-warning-container px-2.5 py-1 font-label text-label-sm text-on-warning-container"
                    }
                  >
                    <span
                      className={
                        session.status === "completed"
                          ? "h-1.5 w-1.5 rounded-full bg-success"
                          : "h-1.5 w-1.5 rounded-full bg-warning"
                      }
                    />
                    {session.status === "completed" ? "Completed" : "In progress"}
                  </span>
                </div>
                <div className="col-span-2 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSessionId(session.id);
                      window.location.href = "/practice/session";
                    }}
                    className="inline-flex items-center rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
                  >
                    Continue
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
