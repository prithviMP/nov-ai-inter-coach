"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge, MetaBadge } from "@/components/ui/Badge";
import type { Question } from "@/lib/api";
import {
  formatSubtopic,
  getActiveSession,
  isBookmarked,
  toggleBookmark,
  type PracticeSession,
} from "@/lib/session-store";

export default function SessionQuestionsPage() {
  const [session, setSession] = useState<PracticeSession | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [hintVisible, setHintVisible] = useState(0);
  const [solutionVisible, setSolutionVisible] = useState(false);

  useEffect(() => {
    const active = getActiveSession();
    setSession(active);
    if (active?.questions[0]) {
      setActiveId(active.questions[0].id);
      setBookmarked(isBookmarked(active.questions[0].id));
    }
  }, []);

  const question: Question | null = useMemo(() => {
    if (!session || !activeId) return null;
    return session.questions.find((item) => item.id === activeId) ?? null;
  }, [session, activeId]);

  useEffect(() => {
    if (!question) return;
    setHintVisible(0);
    setSolutionVisible(false);
    setBookmarked(isBookmarked(question.id));
  }, [question]);

  if (!session) {
    return (
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-md px-gutter-lg py-gutter-xl lg:px-gutter-xl">
        <h1 className="font-headline text-headline-lg text-on-surface">No active session</h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Generate a practice set to see questions here.
        </p>
        <Link
          href="/practice"
          className="inline-flex w-fit items-center rounded-full bg-action-white px-5 py-2 font-label text-label-lg text-on-action-white"
        >
          Configure practice
        </Link>
      </main>
    );
  }

  const activeIndex = session.questions.findIndex((item) => item.id === activeId);
  const current = question ?? session.questions[0];

  function selectQuestion(id: string) {
    setActiveId(id);
  }

  function go(offset: number) {
    const next = session!.questions[activeIndex + offset];
    if (next) setActiveId(next.id);
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
            Your Interview Questions
          </h1>
          <p className="font-body text-body-md text-on-surface-muted">
            Your personalized practice session is ready.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-xs">
          <MetaBadge>Category: {session.categoryLabel ?? session.category.toUpperCase()}</MetaBadge>
          <MetaBadge>Topic: {formatSubtopic(session.subtopic)}</MetaBadge>
          <DifficultyBadge difficulty={session.difficulty} />
          <span className="inline-flex items-center rounded-full bg-surface-elevated px-3 py-1 font-mono text-mono-sm tabular-nums text-on-surface">
            {session.questions.length} Questions
          </span>
          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
          >
            <Icon name="refresh" className="text-[16px]" />
            Generate New Questions
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
        <aside className="flex flex-col gap-gutter-xs rounded-lg border border-border bg-surface-secondary p-gutter-md lg:col-span-4">
          <h2 className="px-2 pb-1 font-label text-label-md text-on-surface-muted">
            Question Navigator
          </h2>
          {session.questions.map((item, index) => {
            const selected = item.id === current.id;
            const completed = Boolean(session.answers[item.id]?.completed);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectQuestion(item.id)}
                className={clsx(
                  "flex w-full items-center justify-between gap-gutter-sm rounded-md px-3.5 py-3 text-left",
                  selected
                    ? "border border-primary bg-primary-container/50 text-on-surface"
                    : "border border-transparent text-on-surface-muted hover:bg-surface-elevated hover:text-on-surface",
                )}
              >
                <div className="flex min-w-0 flex-col">
                  <span
                    className={clsx(
                      "font-mono text-mono-sm",
                      selected ? "text-primary" : undefined,
                    )}
                  >
                    Question {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate font-label text-label-lg">{item.title}</span>
                </div>
                {completed ? (
                  <Icon name="check_circle" className="shrink-0 text-[18px] text-success" />
                ) : selected ? (
                  <Icon name="arrow_forward" className="shrink-0 text-[18px] text-primary" />
                ) : null}
              </button>
            );
          })}
        </aside>

        <article className="flex flex-col gap-gutter-lg rounded-lg border border-border bg-surface-card p-gutter-lg lg:col-span-8 lg:p-gutter-xl">
          <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-border-subtle pb-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-primary">
                Question {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">{current.title}</h2>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <DifficultyBadge difficulty={current.difficulty} />
              <MetaBadge className="bg-surface-elevated">{formatSubtopic(current.subtopic)}</MetaBadge>
              <button
                type="button"
                aria-label={bookmarked ? "Remove bookmark" : "Bookmark question"}
                onClick={() => setBookmarked(toggleBookmark(current))}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-secondary text-primary"
              >
                <Icon name="bookmark" className="text-[18px]" filled={bookmarked} />
              </button>
            </div>
          </header>

          <section className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">Problem Statement</h3>
            <p className="max-w-prose whitespace-pre-wrap font-body text-body-lg text-on-surface">
              {current.body_markdown}
            </p>
          </section>

          {current.examples.length ? (
            <section className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-surface">Examples</h3>
              {current.examples.map((example, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md font-mono text-mono-md text-on-surface"
                >
                  <div>
                    <span className="text-on-surface-muted">Input:</span> {example.input}
                  </div>
                  <div>
                    <span className="text-on-surface-muted">Output:</span> {example.output}
                  </div>
                  {example.explanation ? (
                    <div>
                      <span className="text-on-surface-muted">Explanation:</span>{" "}
                      {example.explanation}
                    </div>
                  ) : null}
                </div>
              ))}
            </section>
          ) : null}

          {current.constraints.length ? (
            <section className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-surface">Input Constraints</h3>
              <p className="font-mono text-mono-md text-on-surface-muted">
                {current.constraints.join(" · ")}
              </p>
            </section>
          ) : null}

          <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
            <section className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="font-label text-label-lg text-on-surface">Expected Concepts</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                {current.expected_concepts.length
                  ? current.expected_concepts.join(", ")
                  : "General problem-solving for this topic."}
              </p>
            </section>
            <section className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="font-label text-label-lg text-on-surface">Follow-up Questions</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                {current.follow_ups[0] ?? "Discuss trade-offs and edge cases with an interviewer."}
              </p>
            </section>
          </div>

          {hintVisible > 0 ? (
            <section className="rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="mb-1 font-label text-label-lg text-on-primary-container">Hints</h3>
              <ul className="list-disc space-y-1 pl-5 font-body text-body-sm text-on-surface-muted">
                {current.hints.slice(0, hintVisible).map((hint, index) => (
                  <li key={index}>{hint}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {solutionVisible && current.reference_answer_markdown ? (
            <section className="rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="mb-1 font-label text-label-lg text-on-surface">Suggested Solution</h3>
              <p className="whitespace-pre-wrap font-body text-body-sm text-on-surface-muted">
                {current.reference_answer_markdown}
              </p>
            </section>
          ) : null}

          <footer className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-border-subtle pt-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() =>
                  setHintVisible((value) =>
                    Math.min(current.hints.length || 1, value + 1),
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                Show Hint
              </button>
              <button
                type="button"
                onClick={() => setSolutionVisible(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                View Solution
              </button>
              <Link
                href={`/practice/session/${current.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                Practice Answer
              </Link>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => go(-1)}
                className="inline-flex items-center rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface-muted hover:text-on-surface disabled:opacity-40"
              >
                Previous
              </button>
              {activeIndex < session.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex items-center rounded-full bg-action-white px-5 py-2 font-label text-label-lg text-on-action-white hover:opacity-90"
                >
                  Next Question
                </button>
              ) : (
                <Link
                  href={`/practice/session/${current.id}`}
                  className="inline-flex items-center rounded-full bg-action-white px-5 py-2 font-label text-label-lg text-on-action-white hover:opacity-90"
                >
                  Practice Last Question
                </Link>
              )}
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
}
