function resolveApiBaseUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";
  const trimmed = configured.replace(/\/$/, "");
  if (trimmed.endsWith("/api/v1")) {
    return trimmed;
  }
  return `${trimmed}/api/v1`;
}

const API_BASE_URL = resolveApiBaseUrl();

export type Difficulty = "easy" | "medium" | "hard";

export type TopicCategory = {
  id: string;
  subtopics: string[];
};

export type TopicsResponse = {
  categories: TopicCategory[];
};

export type Question = {
  id: string;
  category: string;
  subtopic: string;
  difficulty: Difficulty;
  type: string;
  title: string;
  body_markdown: string;
  constraints: string[];
  examples: Array<{
    input: string;
    output: string;
    explanation: string;
  }>;
  hints: string[];
  reference_answer_markdown: string | null;
  expected_complexity: {
    time: string | null;
    space: string | null;
  } | null;
  discussion_points: string[];
  follow_ups: string[];
};

export type GenerateResponse = {
  source: string;
  question: Question;
};

export type ApiError = {
  error: {
    code: string;
    message: string;
  };
};

async function parseError(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as ApiError;
    if (payload?.error?.message) {
      return payload.error.message;
    }
  } catch {
    // Fall through to status text.
  }
  return `Request failed (${response.status})`;
}

export async function fetchTopics(): Promise<TopicsResponse> {
  const response = await fetch(`${API_BASE_URL}/topics`);
  if (!response.ok) {
    throw new Error(await parseError(response));
  }
  return response.json();
}

export async function generateQuestion(input: {
  category: string;
  difficulty: Difficulty;
  subtopic?: string;
}): Promise<GenerateResponse> {
  const body: Record<string, string> = {
    category: input.category,
    difficulty: input.difficulty,
  };
  if (input.subtopic) {
    body.subtopic = input.subtopic;
  }

  const response = await fetch(`${API_BASE_URL}/questions/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json();
}
