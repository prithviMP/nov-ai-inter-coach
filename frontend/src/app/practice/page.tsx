"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import {
  fetchTopics,
  type Difficulty,
  type QuestionCount,
  type TopicCategory,
} from "@/lib/api";
import { formatSubtopic } from "@/lib/session-store";

const COUNTS: QuestionCount[] = [5, 10, 15];

function ConfigureForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "dsa";

  const [categories, setCategories] = useState<TopicCategory[]>([]);
  const [category, setCategory] = useState(initialCategory);
  const [subtopic, setSubtopic] = useState<string>("");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [count, setCount] = useState<QuestionCount>(5);
  const [instructions, setInstructions] = useState("");
  const [topicQuery, setTopicQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchTopics()
      .then((payload) => {
        if (cancelled) return;
        setCategories(payload.categories);
        const exists = payload.categories.some((item) => item.id === initialCategory);
        setCategory(exists ? initialCategory : payload.categories[0]?.id ?? "dsa");
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load topics");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [initialCategory]);

  const selected = useMemo(
    () => categories.find((item) => item.id === category) ?? null,
    [categories, category],
  );

  const filteredSubtopics = useMemo(() => {
    const topics = selected?.subtopics ?? [];
    const query = topicQuery.trim().toLowerCase();
    if (!query) return topics;
    return topics.filter((topic) => topic.toLowerCase().includes(query));
  }, [selected, topicQuery]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!category) return;
    const params = new URLSearchParams({
      category,
      difficulty,
      count: String(count),
    });
    if (subtopic) params.set("subtopic", subtopic);
    if (instructions.trim()) params.set("instructions", instructions.trim());
    router.push(`/practice/loading?${params.toString()}`);
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <div className="flex flex-col gap-1">
        <nav className="mb-2 flex items-center gap-1 text-on-surface-muted">
          <Link href="/" className="font-label text-label-md hover:text-on-surface">
            Overview
          </Link>
          <Icon name="chevron_right" className="text-[14px]" />
          <span className="font-label text-label-md text-on-surface">
            {selected?.label ?? "Practice"}
          </span>
        </nav>
        <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
          Configure Your Interview
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Customize your practice session before generating questions.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-gutter-xl rounded-lg border border-border bg-surface-card p-gutter-lg lg:p-gutter-xl"
      >
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-muted">1. Interview Category</span>
          <div className="flex items-center justify-between gap-gutter-md rounded-md border border-primary/50 bg-primary-container/40 px-gutter-md py-3.5">
            <div className="flex items-center gap-gutter-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
                <Icon name="code" className="text-[18px]" />
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  {selected?.label ?? category}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {selected?.description}
                </span>
              </div>
            </div>
            <Link href="/" className="shrink-0 font-label text-label-md text-on-primary-container hover:underline">
              Change
            </Link>
          </div>
          {categories.length > 1 ? (
            <div className="flex flex-wrap gap-gutter-sm pt-1">
              {categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setCategory(item.id);
                    setSubtopic("");
                  }}
                  className={clsx(
                    "rounded-full border px-4 py-1.5 font-label text-label-md",
                    item.id === category
                      ? "border-primary bg-primary-container text-on-primary-container"
                      : "border-border bg-surface-secondary text-on-surface-muted hover:text-on-surface",
                  )}
                >
                  {item.id.toUpperCase()}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <label htmlFor="topic-search" className="font-label text-label-md text-on-surface-muted">
            2. Select Topic
          </label>
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute left-4 top-3 text-[18px] text-on-surface-muted"
            />
            <input
              id="topic-search"
              type="search"
              value={topicQuery}
              onChange={(event) => setTopicQuery(event.target.value)}
              placeholder={`Search ${selected?.label ?? "topics"}...`}
              className="w-full rounded-full border border-border bg-surface-secondary py-2.5 pl-11 pr-4 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
          <div className="flex flex-wrap gap-gutter-sm pt-1">
            <button
              type="button"
              onClick={() => setSubtopic("")}
              className={clsx(
                "rounded-full border px-4 py-1.5 font-label text-label-md",
                !subtopic
                  ? "border-primary bg-primary-container text-on-primary-container"
                  : "border-border bg-surface-secondary text-on-surface-muted hover:text-on-surface",
              )}
            >
              All Topics
            </button>
            {filteredSubtopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSubtopic(topic)}
                className={clsx(
                  "rounded-full border px-4 py-1.5 font-label text-label-md",
                  subtopic === topic
                    ? "border-primary bg-primary-container text-on-primary-container"
                    : "border-border bg-surface-secondary text-on-surface-muted hover:text-on-surface",
                )}
              >
                {formatSubtopic(topic)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-muted">3. Difficulty Level</span>
          <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3">
            {(
              [
                {
                  id: "easy" as const,
                  title: "Easy",
                  copy: "Fundamental concepts and basic problems.",
                },
                {
                  id: "medium" as const,
                  title: "Medium",
                  copy: "Intermediate problem-solving and practical scenarios.",
                },
                {
                  id: "hard" as const,
                  title: "Hard",
                  copy: "Advanced algorithms and complex problem-solving.",
                },
              ] as const
            ).map((item) => {
              const selectedDifficulty = difficulty === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDifficulty(item.id)}
                  className={clsx(
                    "flex cursor-pointer flex-col gap-1 rounded-md border p-gutter-md text-left",
                    selectedDifficulty
                      ? "border-2 border-primary bg-primary-container/50"
                      : "border-border bg-surface-secondary hover:border-primary/40",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={clsx(
                        "font-title text-title-md",
                        item.id === "easy" && "text-on-success-container",
                        item.id === "medium" && "text-on-primary-container",
                        item.id === "hard" && "text-on-error-container",
                      )}
                    >
                      {item.title}
                    </span>
                    {selectedDifficulty ? (
                      <Icon name="check_circle" className="text-[18px] text-primary" />
                    ) : (
                      <span
                        className={clsx(
                          "h-2 w-2 rounded-full",
                          item.id === "easy" && "bg-success",
                          item.id === "medium" && "bg-warning",
                          item.id === "hard" && "bg-error",
                        )}
                      />
                    )}
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted">{item.copy}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-muted">4. Number of Questions</span>
          <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-3">
            {COUNTS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setCount(value)}
                className={clsx(
                  "rounded-full px-4 py-2.5 font-label text-label-lg tabular-nums",
                  count === value
                    ? "border-2 border-primary bg-primary-container text-on-primary-container"
                    : "border border-border bg-surface-secondary text-on-surface-muted hover:text-on-surface",
                )}
              >
                {value} Questions
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-muted">
            5. Additional Instructions (Optional)
          </span>
          <textarea
            rows={3}
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            placeholder="e.g. Focus on questions commonly asked in product-based companies..."
            className="w-full rounded-md border border-border bg-surface-secondary p-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </label>

        {error ? <p className="font-body text-body-md text-on-error-container">{error}</p> : null}

        <button
          type="submit"
          disabled={loading || !category}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-action-white px-6 py-3.5 text-on-action-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          <Icon name="auto_awesome" className="text-[18px]" />
          <span className="font-label text-label-lg">Generate Interview Questions</span>
        </button>
      </form>
    </main>
  );
}

export default function PracticeConfigurePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-[1280px] px-gutter-lg py-gutter-xl text-on-surface-muted">
          Loading configuration...
        </main>
      }
    >
      <ConfigureForm />
    </Suspense>
  );
}
