"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge, MetaBadge } from "@/components/ui/Badge";
import { stubEvaluateAnswer } from "@/lib/evaluation";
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
  const [answer, setAnswer] = useState("");
  const [hintIndex, setHintIndex] = useState(0);
  const [solutionRevealed, setSolutionRevealed] = useState(false);
  const [evaluation, setEvaluation] = useState<AnswerState["evaluation"]>(null);

  useEffect(() => {
    const active = getActiveSession();
    setSession(active);
    if (!active) return;
    const state = active.answers[questionId];
    if (state) {
      setAnswer(state.answer);
      setHintIndex(state.hintIndex);
      setSolutionRevealed(state.solutionRevealed);
      setEvaluation(state.evaluation);
    }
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

  function persist(patch: Partial<AnswerState>) {
    const updated = updateAnswerState(session!.id, questionId, patch);
    if (updated) setSession(updated);
  }

  function onSubmit() {
    const result = stubEvaluateAnswer(answer, question!);
    setEvaluation(result);
    persist({
      answer,
      evaluation: result,
      completed: true,
      hintIndex,
      solutionRevealed,
    });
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
            Question {String(Math.max(questionNumber, 1)).padStart(2, "0")}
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
        {question.examples[0] ? (
          <div className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md font-mono text-mono-sm text-on-surface">
            <div>
              <span className="text-on-surface-muted">Input:</span> {question.examples[0].input}
            </div>
            <div>
              <span className="text-on-surface-muted">Output:</span> {question.examples[0].output}
            </div>
          </div>
        ) : null}
      </section>

      <div className="flex flex-col gap-gutter-lg lg:col-span-7">
        <section className="flex flex-col gap-gutter-md rounded-lg border border-border bg-surface-card p-gutter-lg">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">Your Approach & Solution</h2>
            <span className="font-label text-label-sm text-on-surface-muted">Markdown & Code</span>
          </div>
          <textarea
            rows={7}
            value={answer}
            onChange={(event) => {
              setAnswer(event.target.value);
              persist({ answer: event.target.value });
            }}
            placeholder="Write your approach or solution here..."
            className="w-full rounded border border-border bg-surface-secondary p-gutter-md font-mono text-mono-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  const next = Math.min(question.hints.length || 1, hintIndex + 1);
                  setHintIndex(next);
                  persist({ hintIndex: next });
                }}
                className="inline-flex items-center rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                Get AI Hint
              </button>
              <button
                type="button"
                onClick={() => {
                  setSolutionRevealed(true);
                  persist({ solutionRevealed: true });
                }}
                className="inline-flex items-center rounded-full border border-border bg-surface-secondary px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-elevated"
              >
                View Suggested Solution
              </button>
            </div>
            <button
              type="button"
              onClick={onSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-action-white px-5 py-2.5 font-label text-label-lg text-on-action-white hover:opacity-90"
            >
              <Icon name="auto_awesome" className="text-[18px]" />
              <span>Submit Answer</span>
            </button>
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

          {solutionRevealed && question.reference_answer_markdown ? (
            <div className="rounded border border-border bg-surface-secondary p-gutter-md">
              <h3 className="mb-1 font-label text-label-lg text-on-surface">Suggested Solution</h3>
              <p className="whitespace-pre-wrap font-body text-body-sm text-on-surface-muted">
                {question.reference_answer_markdown}
              </p>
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
                <h2 className="font-headline text-headline-md text-on-surface">AI Evaluation</h2>
              </div>
              <span className="inline-flex items-center whitespace-nowrap rounded-full bg-success-container px-3 py-1 font-mono text-mono-sm tabular-nums text-on-success-container">
                Overall Score: {evaluation.overall}/10
              </span>
            </header>
            <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-3">
              <div className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md">
                <span className="font-label text-label-sm text-on-surface-muted">
                  Technical Accuracy
                </span>
                <span className="font-mono text-title-md tabular-nums text-on-surface">
                  {evaluation.technical}/10
                </span>
              </div>
              <div className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md">
                <span className="font-label text-label-sm text-on-surface-muted">Problem-Solving</span>
                <span className="font-mono text-title-md tabular-nums text-on-success-container">
                  {evaluation.problemSolving}/10
                </span>
              </div>
              <div className="flex flex-col gap-1 rounded border border-border bg-surface-secondary p-gutter-md">
                <span className="font-label text-label-sm text-on-surface-muted">
                  Complexity Analysis
                </span>
                <span className="font-mono text-title-md tabular-nums text-on-warning-container">
                  {evaluation.complexity}/10
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div>
                <h3 className="font-label text-label-lg text-on-success-container">What you did well</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{evaluation.strengths}</p>
              </div>
              <div>
                <h3 className="font-label text-label-lg text-on-warning-container">Areas to improve</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{evaluation.gaps}</p>
              </div>
              <div>
                <h3 className="font-label text-label-lg text-primary">Suggested improvements</h3>
                <p className="font-body text-body-sm text-on-surface-muted">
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
