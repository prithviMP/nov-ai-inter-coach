"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge } from "@/components/ui/Badge";
import {
  fetchTopics,
  generateQuestions,
  type Difficulty,
  type QuestionCount,
} from "@/lib/api";
import { createSessionFromGenerate, formatSubtopic } from "@/lib/session-store";

function LoadingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "dsa";
  const difficulty = (searchParams.get("difficulty") as Difficulty) || "medium";
  const count = (Number(searchParams.get("count")) || 5) as QuestionCount;
  const subtopic = searchParams.get("subtopic");
  const instructions = searchParams.get("instructions");

  const [categoryLabel, setCategoryLabel] = useState(category.toUpperCase());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const topics = await fetchTopics();
        const meta = topics.categories.find((item) => item.id === category);
        if (!cancelled && meta) {
          setCategoryLabel(meta.label);
        }

        const safeCount: QuestionCount =
          count === 10 || count === 15 ? count : 5;

        const payload = await generateQuestions({
          category,
          difficulty,
          count: safeCount,
          subtopic: subtopic || undefined,
          additional_instructions: instructions || undefined,
        });

        if (cancelled) return;

        createSessionFromGenerate({
          category: payload.category,
          categoryLabel: meta?.label,
          subtopic: payload.subtopic,
          difficulty: payload.difficulty,
          count_requested: safeCount,
          additional_instructions: payload.additional_instructions,
          questions: payload.questions,
        });

        router.replace("/practice/session");
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to generate questions");
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [category, count, difficulty, instructions, router, subtopic]);

  return (
    <main className="flex flex-1 items-center justify-center p-gutter-lg lg:p-gutter-xl">
      <section
        aria-live="polite"
        aria-busy={!error}
        className="flex w-full max-w-lg flex-col items-center gap-gutter-lg rounded-lg border border-border p-gutter-xl text-center"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(229, 169, 60, 0.18) 0%, rgba(22, 24, 31, 1) 70%)",
        }}
      >
        {!error ? (
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-primary-container border-t-primary" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-primary">
              <Icon name="auto_awesome" className="text-[24px]" />
            </div>
          </div>
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-container text-on-error-container">
            <Icon name="error" className="text-[24px]" />
          </div>
        )}

        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-on-surface">
            {error ? "Could not craft your interview" : "Crafting your interview..."}
          </h1>
          <p className="text-pretty font-body text-body-md text-on-surface-muted">
            {error ??
              "Our AI is preparing personalized questions based on your selected topic and difficulty."}
          </p>
        </div>

        {!error ? (
          <div className="h-1.5 w-full overflow-hidden rounded-full border border-border-subtle bg-surface-secondary">
            <div className="h-full w-2/5 animate-indeterminate rounded-full bg-primary" />
          </div>
        ) : null}

        <div className="grid w-full grid-cols-1 gap-gutter-md rounded-md border border-border bg-surface-secondary p-gutter-md text-left sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-muted">Category</span>
            <span className="font-label text-label-lg text-on-surface">{categoryLabel}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-muted">Topic</span>
            <span className="font-label text-label-lg text-on-surface">
              {formatSubtopic(subtopic)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-muted">Difficulty</span>
            <DifficultyBadge difficulty={difficulty} className="w-fit px-2.5 py-0.5" />
          </div>
        </div>

        <div className="flex items-center gap-gutter-md pt-1">
          <Link
            href={`/practice?category=${category}`}
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface-secondary px-5 py-2 font-label text-label-md text-on-surface transition-colors hover:bg-surface-elevated"
          >
            {error ? "Try again" : "Cancel"}
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function PracticeLoadingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 items-center justify-center text-on-surface-muted">
          Preparing...
        </main>
      }
    >
      <LoadingContent />
    </Suspense>
  );
}
