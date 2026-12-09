"use client";

import { useEffect, useState } from "react";
import { formatSubtopic, getPerformanceStats } from "@/lib/session-store";

type Stats = ReturnType<typeof getPerformanceStats>;

export default function PerformancePage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    setStats(getPerformanceStats());
  }, []);

  if (!stats) {
    return (
      <main className="mx-auto max-w-[1280px] px-gutter-lg py-gutter-xl text-on-surface-muted">
        Loading performance...
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
          Performance
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Local practice metrics derived from your sessions in this browser.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
        <article className="rounded-lg border border-border bg-surface-card p-gutter-lg">
          <span className="font-label text-label-md text-on-surface-muted">
            Total Questions Practiced
          </span>
          <div className="mt-2 font-headline text-display-lg tabular-nums text-on-surface">
            {stats.questionsPracticed}
          </div>
        </article>
        <article className="rounded-lg border border-border bg-surface-card p-gutter-lg">
          <span className="font-label text-label-md text-on-surface-muted">
            Average AI Evaluation Score
          </span>
          <div className="mt-2 font-headline text-display-lg tabular-nums text-on-surface">
            {stats.averageScore ? `${stats.averageScore.toFixed(1)}/10` : "—"}
          </div>
        </article>
        <article className="rounded-lg border border-border bg-surface-card p-gutter-lg">
          <span className="font-label text-label-md text-on-surface-muted">Sessions</span>
          <div className="mt-2 font-headline text-display-lg tabular-nums text-on-surface">
            {stats.sessionsCount}
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        <article className="rounded-lg border border-border bg-surface-secondary p-gutter-lg">
          <h2 className="font-title text-title-md text-on-surface">Strongest Topics</h2>
          <ul className="mt-4 flex flex-col gap-gutter-sm">
            {stats.strongestTopics.length === 0 ? (
              <li className="font-body text-body-sm text-on-surface-muted">
                Submit answers to see topic strength.
              </li>
            ) : (
              stats.strongestTopics.map((topic) => (
                <li
                  key={topic.topic}
                  className="flex items-center justify-between rounded-md border border-border bg-surface-card px-3 py-2"
                >
                  <span className="font-label text-label-lg text-on-surface">
                    {formatSubtopic(topic.topic)}
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-on-success-container">
                    {topic.average.toFixed(1)}/10
                  </span>
                </li>
              ))
            )}
          </ul>
        </article>
        <article className="rounded-lg border border-border bg-surface-secondary p-gutter-lg">
          <h2 className="font-title text-title-md text-on-surface">Needs Improvement</h2>
          <ul className="mt-4 flex flex-col gap-gutter-sm">
            {stats.weakestTopics.length === 0 ? (
              <li className="font-body text-body-sm text-on-surface-muted">
                No weak topics yet.
              </li>
            ) : (
              stats.weakestTopics.map((topic) => (
                <li
                  key={topic.topic}
                  className="flex items-center justify-between rounded-md border border-border bg-surface-card px-3 py-2"
                >
                  <span className="font-label text-label-lg text-on-surface">
                    {formatSubtopic(topic.topic)}
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-on-warning-container">
                    {topic.average.toFixed(1)}/10
                  </span>
                </li>
              ))
            )}
          </ul>
        </article>
      </section>

      <section className="rounded-lg border border-border bg-surface-card p-gutter-lg">
        <h2 className="font-title text-title-md text-on-surface">Recent Sessions</h2>
        <ul className="mt-4 flex flex-col gap-gutter-sm">
          {stats.recentSessions.length === 0 ? (
            <li className="font-body text-body-sm text-on-surface-muted">No sessions yet.</li>
          ) : (
            stats.recentSessions.map((session) => (
              <li
                key={session.id}
                className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-md border border-border bg-surface-secondary px-3 py-3"
              >
                <div>
                  <div className="font-label text-label-lg text-on-surface">
                    {session.categoryLabel ?? session.category.toUpperCase()} ·{" "}
                    {formatSubtopic(session.subtopic)}
                  </div>
                  <div className="font-body text-body-sm text-on-surface-muted">
                    {new Date(session.createdAt).toLocaleString()}
                  </div>
                </div>
                <span className="font-mono text-mono-sm tabular-nums text-on-surface-muted">
                  {session.questions.length} q · {session.status}
                </span>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}
