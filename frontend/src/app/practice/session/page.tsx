"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge, MetaBadge } from "@/components/ui/Badge";
import { McqOptions } from "@/components/questions/McqOptions";
import { evaluateAnswer, type Question } from "@/lib/api";
import {
  formatSubtopic,
  getActiveSession,
  isBookmarked,
  toggleBookmark,
  updateAnswerState,
  type PracticeSession,
} from "@/lib/session-store";

export default function SessionQuestionsPage() {
  const [session, setSession] = useState<PracticeSession | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [hintVisible, setHintVisible] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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
    if (!session || !question) return;
    const state = session.answers[question.id];
    setHintVisible(state?.hintIndex ?? 0);
    setSelectedOptionId(state?.selectedOptionId ?? null);
    setSubmitted(Boolean(state?.completed));
    setSubmitError(null);
    setSubmitting(false);
    setBookmarked(isBookmarked(question.id));
  }, [session, question]);

  if (!session) {
    return (
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-md px-gutter-lg py-gutter-xl lg:px-gutter-xl">
        <h1 className="font-headline text-headline-lg text-on-surface">No active session</h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Generate an MCQ practice set to see questions here.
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
  const evaluation = session.answers[current.id]?.evaluation ?? null;

  function selectQuestion(id: string) {
    setActiveId(id);
  }

  function go(offset: number) {
    const next = session!.questions[activeIndex + offset];
    if (next) setActiveId(next.id);
  }

  async function submitAnswer() {
    if (!selectedOptionId || !current || !session || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await evaluateAnswer({
        question: current,
        selectedOptionId,
      });
      const updated = updateAnswerState(session.id, current.id, {
        selectedOptionId,
        evaluation: result,
        completed: true,
        explanationRevealed: true,
        hintIndex: hintVisible,
      });
      if (updated) setSession(updated);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to evaluate answer");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
            Your Interview Questions
          </h1>
          <p className="font-body text-body-md text-on-surface-muted">
            MCQ practice session — pick an answer for each question.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-xs">
          <MetaBadge>Category: {session.categoryLabel ?? session.category.toUpperCase()}</MetaBadge>
          <MetaBadge>Topic: {formatSubtopic(session.subtopic)}</MetaBadge>
          <DifficultyBadge difficulty={session.difficulty} />
          <span className="inline-flex items-center rounded-full bg-surface-elevated px-3 py-1 font-mono text-mono-sm tabular-nums text-on-surface">
            {session.questions.length} MCQs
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
            const wasCorrect = session.answers[item.id]?.evaluation?.correct;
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
                  <Icon
                    name={wasCorrect ? "check_circle" : "cancel"}
                    className={clsx(
                      "shrink-0 text-[18px]",
                      wasCorrect ? "text-success" : "text-error",
                    )}
                  />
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
                Question {String(activeIndex + 1).padStart(2, "0")} · MCQ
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
            <h3 className="font-title text-title-md text-on-surface">Question</h3>
            <p className="max-w-prose whitespace-pre-wrap font-body text-body-lg text-on-surface">
              {current.body_markdown}
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">Choices</h3>
            <McqOptions
              options={current.options}
              selectedOptionId={selectedOptionId}
              correctOptionId={current.correct_option_id}
              showResult={submitted}
              disabled={submitted}
              onSelect={(optionId) => {
                setSelectedOptionId(optionId);
                if (session) {
                  const updated = updateAnswerState(session.id, current.id, {
                    selectedOptionId: optionId,
                  });
                  if (updated) setSession(updated);
                }
              }}
            />
          </section>

          {current.expected_concepts.length ? (
            <section className="rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="font-label text-label-lg text-on-surface">Expected Concepts</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                {current.expected_concepts.join(", ")}
              </p>
            </section>
          ) : null}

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

          {submitError ? (
            <p className="rounded border border-error-container bg-error-container/30 px-3 py-2 font-body text-body-sm text-on-error-container">
              {submitError}
            </p>
          ) : null}

          {submitted && evaluation ? (
            <section
              className="rounded-lg border border-border p-gutter-md"
              style={{
                background:
                  "radial-gradient(circle at 92% 10%, rgba(229, 169, 60, 0.2) 0%, rgba(22, 24, 31, 1) 60%)",
              }}
            >
              <div className="mb-2 flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-lg text-on-surface">Result</h3>
                <span
                  className={clsx(
                    "rounded-full px-3 py-1 font-mono text-mono-sm",
                    evaluation.correct
                      ? "bg-success-container text-on-success-container"
                      : "bg-error-container text-on-error-container",
                  )}
                >
                  {evaluation.correct ? "Correct" : "Incorrect"} · {evaluation.overall}/10
                </span>
              </div>
              <p className="whitespace-pre-wrap font-body text-body-sm text-on-surface-muted">
                {evaluation.gaps !== "None for this question."
                  ? `${evaluation.gaps}\n\n${evaluation.suggestions}`
                  : evaluation.suggestions}
              </p>
            </section>
          ) : null}

          <footer className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-border-subtle pt-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  const next = Math.min(current.hints.length || 1, hintVisible + 1);
                  setHintVisible(next);
                  if (session) {
                    const updated = updateAnswerState(session.id, current.id, {
                      hintIndex: next,
                    });
                    if (updated) setSession(updated);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                Show Hint
              </button>
              <Link
                href={`/practice/session/${current.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                Focus Mode
              </Link>
              {!submitted ? (
                <button
                  type="button"
                  disabled={!selectedOptionId || submitting}
                  onClick={() => {
                    void submitAnswer();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-action-white px-5 py-2 font-label text-label-lg text-on-action-white hover:opacity-90 disabled:opacity-40"
                >
                  {submitting ? "Evaluating..." : "Submit Answer"}
                </button>
              ) : null}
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
              <button
                type="button"
                disabled={activeIndex >= session.questions.length - 1}
                onClick={() => go(1)}
                className="inline-flex items-center rounded-full bg-action-white px-5 py-2 font-label text-label-lg text-on-action-white hover:opacity-90 disabled:opacity-40"
              >
                Next Question
              </button>
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
}
