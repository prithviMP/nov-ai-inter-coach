"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge, MetaBadge } from "@/components/ui/Badge";
import { McqOptions } from "@/components/questions/McqOptions";
import { evaluateAnswer } from "@/lib/api";
import {
  formatSubtopic,
  getActiveSession,
  updateAnswerState,
  type AnswerState,
  type PracticeSession,
} from "@/lib/session-store";

export default function PracticeAnswerPage() {
  const params = useParams<{ questionId: string }>();
  const questionId = params.questionId;

  const [session, setSession] = useState<PracticeSession | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hintIndex, setHintIndex] = useState(0);
  const [evaluation, setEvaluation] = useState<AnswerState["evaluation"]>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const active = getActiveSession();
    setSession(active);
    if (!active) return;
    const state = active.answers[questionId];
    if (state) {
      setSelectedOptionId(state.selectedOptionId);
      setHintIndex(state.hintIndex);
      setEvaluation(state.evaluation);
    }
    setSubmitError(null);
    setSubmitting(false);
  }, [questionId]);

  const question = useMemo(
    () => session?.questions.find((item) => item.id === questionId) ?? null,
    [session, questionId],
  );

  const questionNumber = useMemo(() => {
    if (!session) return 1;
    return session.questions.findIndex((item) => item.id === questionId) + 1;
  }, [session, questionId]);

  if (!session || !question) {
    return (
      <main className="mx-auto max-w-[1280px] px-gutter-lg py-gutter-xl">
        <h1 className="font-headline text-headline-md text-on-surface">Question not found</h1>
        <Link href="/practice/session" className="mt-4 inline-flex text-primary hover:underline">
          Back to questions
        </Link>
      </main>
    );
  }

  const activeQuestion = question;
  const activeSession = session;
  const submitted = Boolean(evaluation);

  function persist(patch: Partial<AnswerState>) {
    const updated = updateAnswerState(activeSession.id, questionId, patch);
    if (updated) setSession(updated);
  }

  async function onSubmit() {
    if (!selectedOptionId || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await evaluateAnswer({
        question: activeQuestion,
        selectedOptionId,
      });
      setEvaluation(result);
      persist({
        selectedOptionId,
        evaluation: result,
        completed: true,
        explanationRevealed: true,
        hintIndex,
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to evaluate answer");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-start gap-gutter-lg px-gutter-lg py-gutter-xl lg:grid-cols-12 lg:px-gutter-xl">
      <div className="col-span-full flex items-center justify-between gap-gutter-md">
        <Link
          href="/practice/session"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
        >
          <Icon name="arrow_back" className="text-[16px]" />
          <span>Back to Questions</span>
        </Link>
      </div>

      <section className="flex flex-col gap-gutter-md rounded-lg border border-border bg-surface-card p-gutter-lg lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-sm text-primary">
            Question {String(Math.max(questionNumber, 1)).padStart(2, "0")} · MCQ
          </span>
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <DifficultyBadge difficulty={question.difficulty} className="px-2.5 py-0.5" />
            <MetaBadge className="bg-surface-elevated px-2.5 py-0.5">
              {formatSubtopic(question.subtopic)}
            </MetaBadge>
          </div>
        </div>
        <h1 className="font-headline text-headline-md text-on-surface">{question.title}</h1>
        <p className="whitespace-pre-wrap font-body text-body-md text-on-surface-muted">
          {question.body_markdown}
        </p>
      </section>

      <div className="flex flex-col gap-gutter-lg lg:col-span-7">
        <section className="flex flex-col gap-gutter-md rounded-lg border border-border bg-surface-card p-gutter-lg">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">Select an answer</h2>
            <span className="font-label text-label-sm text-on-surface-muted">Single choice</span>
          </div>

          <McqOptions
            options={question.options}
            selectedOptionId={selectedOptionId}
            correctOptionId={question.correct_option_id}
            showResult={submitted}
            disabled={submitted || submitting}
            onSelect={(optionId) => {
              setSelectedOptionId(optionId);
              persist({ selectedOptionId: optionId });
            }}
          />

          {submitError ? (
            <p className="rounded border border-error-container bg-error-container/30 px-3 py-2 font-body text-body-sm text-on-error-container">
              {submitError}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                const next = Math.min(question.hints.length || 1, hintIndex + 1);
                setHintIndex(next);
                persist({ hintIndex: next });
              }}
              className="inline-flex items-center rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
            >
              Get Hint
            </button>
            {!submitted ? (
              <button
                type="button"
                disabled={!selectedOptionId || submitting}
                onClick={() => {
                  void onSubmit();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-action-white px-5 py-2.5 font-label text-label-lg text-on-action-white hover:opacity-90 disabled:opacity-40"
              >
                <Icon name="auto_awesome" className="text-[18px]" />
                <span>{submitting ? "Evaluating..." : "Submit Answer"}</span>
              </button>
            ) : null}
          </div>

          {hintIndex > 0 ? (
            <div className="rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="mb-1 font-label text-label-lg text-on-primary-container">Hints</h3>
              <ul className="list-disc space-y-1 pl-5 font-body text-body-sm text-on-surface-muted">
                {question.hints.slice(0, hintIndex).map((hint, index) => (
                  <li key={index}>{hint}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        {evaluation ? (
          <section
            className="flex flex-col gap-gutter-md rounded-lg border border-border p-gutter-lg"
            style={{
              background:
                "radial-gradient(circle at 92% 10%, rgba(229, 169, 60, 0.2) 0%, rgba(22, 24, 31, 1) 60%)",
            }}
          >
            <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-border-subtle pb-gutter-sm">
              <div className="flex items-center gap-2">
                <Icon name="auto_awesome" className="text-[20px] text-primary" />
                <h2 className="font-headline text-headline-md text-on-surface">MCQ Result</h2>
              </div>
              <span
                className={clsx(
                  "inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 font-mono text-mono-sm tabular-nums",
                  evaluation.correct
                    ? "bg-success-container text-on-success-container"
                    : "bg-error-container text-on-error-container",
                )}
              >
                {evaluation.correct ? "Correct" : "Incorrect"} · {evaluation.overall}/10
              </span>
            </header>
            <div className="flex flex-col gap-gutter-sm">
              <div>
                <h3 className="font-label text-label-lg text-on-success-container">Feedback</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{evaluation.strengths}</p>
              </div>
              <div>
                <h3 className="font-label text-label-lg text-on-warning-container">Details</h3>
                <p className="whitespace-pre-wrap font-body text-body-sm text-on-surface-muted">
                  {evaluation.gaps}
                </p>
              </div>
              <div>
                <h3 className="font-label text-label-lg text-primary">Explanation</h3>
                <p className="whitespace-pre-wrap font-body text-body-sm text-on-surface-muted">
                  {evaluation.suggestions}
                </p>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
