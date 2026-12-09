"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { fetchTopics, type Difficulty, type TopicCategory } from "@/lib/api";
import { getPerformanceStats } from "@/lib/session-store";

const TRACK_ICONS: Record<string, string> = {
  dsa: "code",
  lld: "layers",
  hld: "hub",
  core: "database",
};

const TRACK_DOT: Record<string, string> = {
  dsa: "bg-primary",
  lld: "bg-secondary",
  hld: "bg-success",
  core: "bg-secondary",
};

export default function HomePage() {
  const [categories, setCategories] = useState<TopicCategory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState(() => ({
    sessionsCount: 0,
    questionsPracticed: 0,
    averageScore: 0,
    strongestTopics: [] as Array<{ topic: string; average: number; count: number }>,
  }));
  const [quickCategory, setQuickCategory] = useState("dsa");
  const [quickDifficulty, setQuickDifficulty] = useState<Difficulty>("medium");

  useEffect(() => {
    setStats(getPerformanceStats());
    let cancelled = false;
    fetchTopics()
      .then((payload) => {
        if (!cancelled) {
          setCategories(payload.categories);
          if (payload.categories[0]) {
            setQuickCategory(payload.categories[0].id);
          }
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load topics");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning, Developer";
    if (hour < 18) return "Good afternoon, Developer";
    return "Good evening, Developer";
  }, []);

  const averagePct = Math.round(stats.averageScore * 10);

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <section aria-label="Welcome" className="flex flex-col justify-between gap-gutter-lg lg:flex-row lg:items-center">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-muted">{greeting}</span>
          <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
            Your next interview starts here.
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <div className="hidden items-center gap-gutter-md border-l border-border pl-gutter-lg xl:flex">
            <div className="flex h-11 w-11 items-center justify-center rounded border border-border bg-surface-card text-primary">
              <Icon name="verified" className="text-[22px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-on-surface">Keep it going!</span>
              <span className="font-body text-body-sm text-on-surface-muted">
                {stats.sessionsCount} interview{stats.sessionsCount === 1 ? "" : "s"} so far.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-full bg-action-white px-5 py-2.5 text-on-action-white transition-opacity hover:opacity-90"
            >
              <Icon name="add" className="text-[18px]" />
              <span className="font-label text-label-lg">Start Practicing</span>
            </Link>
            <a
              href="#quick-practice"
              className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary-container px-5 py-2.5 text-on-secondary-container transition-colors hover:bg-surface-elevated"
            >
              <span className="font-label text-label-lg">Quick Practice</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-label="Key metrics" className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-12">
        <article
          className="flex min-h-[210px] flex-col justify-between rounded-lg border border-border p-gutter-lg md:col-span-3"
          style={{
            background:
              "radial-gradient(circle at 86% 20%, rgba(229, 169, 60, 0.36) 0%, rgba(22, 24, 31, 1) 68%)",
          }}
        >
          <header className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-body-md text-on-surface">Questions Practiced</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-action-white text-on-action-white">
              <Icon name="code" className="text-[16px]" />
            </span>
          </header>
          <div className="flex items-end justify-between">
            <span className="font-headline text-display-lg tabular-nums text-on-surface">
              {stats.questionsPracticed}
            </span>
            <span className="font-label text-label-sm text-on-primary-container">
              {stats.sessionsCount} sessions
            </span>
          </div>
        </article>

        <article className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-card p-gutter-lg md:col-span-4">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 70% 30%, rgba(229, 169, 60, 0.22) 0%, rgba(22, 24, 31, 1) 65%)",
            }}
          />
          <header className="relative z-10 flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface">Average Score</span>
          </header>
          <div className="relative z-10 flex items-end justify-between gap-gutter-sm">
            <span className="font-headline text-display-lg tabular-nums text-on-surface">
              {stats.averageScore ? `${averagePct}%` : "—"}
            </span>
            <span className="font-body text-body-sm text-on-surface">
              Last {Math.min(stats.sessionsCount, 12)} sessions
            </span>
          </div>
        </article>

        <article
          className="flex min-h-[210px] flex-col justify-between rounded-lg border border-border bg-surface-card p-gutter-lg md:col-span-5"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(124, 141, 166, 0.16) 0%, rgba(22, 24, 31, 1) 70%)",
          }}
        >
          <header className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-body-md text-on-surface">Interviews Completed</span>
            <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-mono-sm tabular-nums text-on-surface">
              Total: {stats.sessionsCount}
            </span>
          </header>
          <div className="relative flex h-32 items-end justify-between gap-2 pt-gutter-md">
            {[24, 16, 12, 14, 20, 16, 12, 24, 16].map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-full bg-gradient-to-b from-secondary/70 to-surface-card"
                style={{ height: `${height * 4}px` }}
              />
            ))}
          </div>
        </article>
      </section>

      <section
        aria-labelledby="tracks-heading"
        className="flex flex-col gap-gutter-lg rounded-lg border border-border bg-surface-secondary p-gutter-lg"
      >
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <h2 id="tracks-heading" className="font-headline text-headline-md text-on-surface">
              Choose your interview track
            </h2>
            <span className="hidden text-border sm:inline">|</span>
            <span className="font-body text-body-sm text-on-surface-muted">
              {categories.length || 4} domains available
            </span>
          </div>
          <Link
            href="/practice"
            className="font-label text-label-md text-on-surface underline underline-offset-4 transition-colors hover:text-primary"
          >
            Configure Custom Session
          </Link>
        </header>

        {error ? <p className="font-body text-body-md text-on-error-container">{error}</p> : null}

        <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 xl:grid-cols-3">
          {(categories.length
            ? categories
            : [
                {
                  id: "dsa",
                  label: "Data Structures & Algorithms",
                  description: "Problem-solving & coding patterns",
                  subtopics: [],
                },
              ]
          ).map((category) => (
            <Link
              key={category.id}
              href={`/practice?category=${category.id}`}
              className="group flex items-center justify-between gap-gutter-md rounded-md border border-border bg-surface-card px-gutter-md py-4 transition-colors hover:border-primary/60 hover:bg-surface-elevated"
            >
              <div className="flex min-w-0 items-center gap-gutter-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-on-surface">
                  <Icon name={TRACK_ICONS[category.id] ?? "school"} className="text-[18px]" />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-title text-title-md text-on-surface">
                    {category.label}
                  </span>
                  <span className="truncate font-body text-body-sm text-on-surface-muted">
                    {category.description}
                  </span>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-elevated px-2.5 py-1 font-label text-label-sm text-on-surface-muted">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${TRACK_DOT[category.id] ?? "bg-primary"}`}
                />
                {category.id.toUpperCase()}
              </span>
            </Link>
          ))}
        </div>

        <div
          id="quick-practice"
          className="grid grid-cols-1 items-end gap-gutter-md border-t border-border-subtle pt-gutter-lg md:grid-cols-2 xl:grid-cols-4"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-muted">Quick Practice Topic</span>
            <select
              value={quickCategory}
              onChange={(event) => setQuickCategory(event.target.value)}
              className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-muted">Difficulty</span>
            <select
              value={quickDifficulty}
              onChange={(event) => setQuickDifficulty(event.target.value as Difficulty)}
              className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>
          <div className="xl:col-span-2">
            <Link
              href={`/practice/loading?category=${quickCategory}&difficulty=${quickDifficulty}&count=5`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-action-white px-5 py-2.5 text-on-action-white transition-opacity hover:opacity-90"
            >
              <Icon name="bolt" className="text-[18px]" />
              <span className="font-label text-label-lg">Generate 5 Questions</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
