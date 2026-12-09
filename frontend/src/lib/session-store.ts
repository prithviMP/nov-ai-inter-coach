import type { Difficulty, Question, QuestionCount } from "@/lib/api";
import type { StubEvaluation } from "@/lib/evaluation";

const SESSIONS_KEY = "prepai:sessions";
const ACTIVE_KEY = "prepai:activeSessionId";
const BOOKMARKS_KEY = "prepai:bookmarks";

export type AnswerState = {
  selectedOptionId: string | null;
  hintIndex: number;
  explanationRevealed: boolean;
  evaluation: StubEvaluation | null;
  completed: boolean;
};

export type PracticeSession = {
  id: string;
  createdAt: string;
  status: "in_progress" | "completed";
  category: string;
  categoryLabel?: string;
  subtopic: string | null;
  difficulty: Difficulty;
  count_requested: number;
  additional_instructions: string | null;
  questions: Question[];
  answers: Record<string, AnswerState>;
};

export type Bookmark = {
  savedAt: string;
  question: Question;
};

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function listSessions(): PracticeSession[] {
  return readJson<PracticeSession[]>(SESSIONS_KEY, []).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

export function getSession(id: string): PracticeSession | null {
  return listSessions().find((session) => session.id === id) ?? null;
}

export function getActiveSession(): PracticeSession | null {
  const activeId = readJson<string | null>(ACTIVE_KEY, null);
  if (!activeId) {
    return null;
  }
  return getSession(activeId);
}

export function setActiveSessionId(id: string | null): void {
  if (!canUseStorage()) {
    return;
  }
  if (!id) {
    window.localStorage.removeItem(ACTIVE_KEY);
    return;
  }
  window.localStorage.setItem(ACTIVE_KEY, JSON.stringify(id));
}

export function saveSession(session: PracticeSession): void {
  const sessions = listSessions();
  const index = sessions.findIndex((item) => item.id === session.id);
  if (index >= 0) {
    sessions[index] = session;
  } else {
    sessions.unshift(session);
  }
  writeJson(SESSIONS_KEY, sessions);
}

export function createSessionFromGenerate(input: {
  category: string;
  categoryLabel?: string;
  subtopic: string | null;
  difficulty: Difficulty;
  count_requested: QuestionCount;
  additional_instructions: string | null;
  questions: Question[];
}): PracticeSession {
  const answers: Record<string, AnswerState> = {};
  input.questions.forEach((question) => {
    answers[question.id] = {
      selectedOptionId: null,
      hintIndex: 0,
      explanationRevealed: false,
      evaluation: null,
      completed: false,
    };
  });

  const session: PracticeSession = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "in_progress",
    category: input.category,
    categoryLabel: input.categoryLabel,
    subtopic: input.subtopic,
    difficulty: input.difficulty,
    count_requested: input.count_requested,
    additional_instructions: input.additional_instructions,
    questions: input.questions,
    answers,
  };
  saveSession(session);
  setActiveSessionId(session.id);
  return session;
}

export function updateAnswerState(
  sessionId: string,
  questionId: string,
  patch: Partial<AnswerState>,
): PracticeSession | null {
  const session = getSession(sessionId);
  if (!session) {
    return null;
  }
  const current = session.answers[questionId] ?? {
    selectedOptionId: null,
    hintIndex: 0,
    explanationRevealed: false,
    evaluation: null,
    completed: false,
  };
  session.answers[questionId] = { ...current, ...patch };
  const allDone = session.questions.every((question) =>
    Boolean(session.answers[question.id]?.completed),
  );
  session.status = allDone ? "completed" : "in_progress";
  saveSession(session);
  return session;
}

export function listBookmarks(): Bookmark[] {
  return readJson<Bookmark[]>(BOOKMARKS_KEY, []).sort((a, b) =>
    b.savedAt.localeCompare(a.savedAt),
  );
}

export function isBookmarked(questionId: string): boolean {
  return listBookmarks().some((item) => item.question.id === questionId);
}

export function toggleBookmark(question: Question): boolean {
  const bookmarks = listBookmarks();
  const index = bookmarks.findIndex((item) => item.question.id === question.id);
  if (index >= 0) {
    bookmarks.splice(index, 1);
    writeJson(BOOKMARKS_KEY, bookmarks);
    return false;
  }
  bookmarks.unshift({ savedAt: new Date().toISOString(), question });
  writeJson(BOOKMARKS_KEY, bookmarks);
  return true;
}

export function getPerformanceStats() {
  const sessions = listSessions();
  const practicedQuestionIds = new Set<string>();
  const topicScores: Record<string, number[]> = {};
  let scoreSum = 0;
  let scoreCount = 0;

  sessions.forEach((session) => {
    session.questions.forEach((question) => {
      const answer = session.answers[question.id];
      if (!answer?.completed && !answer?.evaluation) {
        return;
      }
      practicedQuestionIds.add(question.id);
      if (answer.evaluation) {
        scoreSum += answer.evaluation.overall;
        scoreCount += 1;
        const key = question.subtopic || session.category;
        topicScores[key] = topicScores[key] ?? [];
        topicScores[key].push(answer.evaluation.overall);
      }
    });
  });

  const topicAverages = Object.entries(topicScores)
    .map(([topic, scores]) => ({
      topic,
      average: scores.reduce((sum, value) => sum + value, 0) / scores.length,
      count: scores.length,
    }))
    .sort((a, b) => b.average - a.average);

  return {
    sessionsCount: sessions.length,
    questionsPracticed: practicedQuestionIds.size,
    averageScore: scoreCount ? scoreSum / scoreCount : 0,
    strongestTopics: topicAverages.slice(0, 3),
    weakestTopics: [...topicAverages].reverse().slice(0, 3),
    recentSessions: sessions.slice(0, 5),
  };
}

export function formatSubtopic(value: string | null | undefined): string {
  if (!value) {
    return "Any topic";
  }
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function difficultyLabel(value: Difficulty): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
