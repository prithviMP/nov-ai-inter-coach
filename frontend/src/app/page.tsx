"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import {
  Difficulty,
  GenerateResponse,
  TopicCategory,
  fetchTopics,
  generateQuestion,
} from "@/lib/api";

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export default function HomePage() {
  const [categories, setCategories] = useState<TopicCategory[]>([]);
  const [category, setCategory] = useState("");
  const [subtopic, setSubtopic] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadTopics() {
      setLoadingTopics(true);
      setError(null);
      try {
        const payload = await fetchTopics();
        if (cancelled) {
          return;
        }
        setCategories(payload.categories);
        const first = payload.categories[0];
        if (first) {
          setCategory(first.id);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load topics");
        }
      } finally {
        if (!cancelled) {
          setLoadingTopics(false);
        }
      }
    }

    loadTopics();
    return () => {
      cancelled = true;
    };
  }, []);

  const subtopics = useMemo(() => {
    const selected = categories.find((item) => item.id === category);
    return selected?.subtopics ?? [];
  }, [categories, category]);

  useEffect(() => {
    setSubtopic("");
  }, [category]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!category) {
      return;
    }

    setGenerating(true);
    setError(null);
    setResult(null);

    try {
      const payload = await generateQuestion({
        category,
        difficulty,
        subtopic: subtopic || undefined,
      });
      setResult(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate question");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <main>
      <h1>AI Interview Coach</h1>
      <p className="lead">
        Placeholder UI. Select a topic and difficulty to draw one question from
        the SQLite bank.
      </p>

      <section className="panel">
        <form className="form-grid" onSubmit={onSubmit}>
          <label>
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              disabled={loadingTopics || categories.length === 0}
              required
            >
              {categories.length === 0 ? (
                <option value="">No categories</option>
              ) : (
                categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.id}
                  </option>
                ))
              )}
            </select>
          </label>

          <label>
            Subtopic
            <select
              value={subtopic}
              onChange={(event) => setSubtopic(event.target.value)}
              disabled={loadingTopics || !category}
            >
              <option value="">Any</option>
              {subtopics.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Difficulty
            <select
              value={difficulty}
              onChange={(event) =>
                setDifficulty(event.target.value as Difficulty)
              }
            >
              {DIFFICULTIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" disabled={loadingTopics || generating || !category}>
            {generating ? "Generating..." : "Generate question"}
          </button>
        </form>

        {loadingTopics ? <p className="status">Loading topics...</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </section>

      {result ? (
        <section className="panel result">
          <h2>{result.question.title}</h2>
          <p className="meta">
            {result.question.category} / {result.question.subtopic} /{" "}
            {result.question.difficulty} · source: {result.source}
          </p>
          <div className="body">{result.question.body_markdown}</div>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </section>
      ) : null}
    </main>
  );
}
