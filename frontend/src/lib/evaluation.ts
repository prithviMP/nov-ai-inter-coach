import type { Question } from "@/lib/api";

export type StubEvaluation = {
  overall: number;
  technical: number;
  problemSolving: number;
  complexity: number;
  strengths: string;
  gaps: string;
  suggestions: string;
};

function tokenize(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9_+]+/)
      .filter((token) => token.length > 2),
  );
}

export function stubEvaluateAnswer(
  answer: string,
  question: Question,
): StubEvaluation {
  const trimmed = answer.trim();
  if (!trimmed) {
    return {
      overall: 2,
      technical: 2,
      problemSolving: 2,
      complexity: 1,
      strengths: "You opened the editor. That is a start.",
      gaps: "The answer is empty, so there is nothing to score yet.",
      suggestions: "Write your approach, edge cases, and complexity before submitting.",
    };
  }

  const reference = question.reference_answer_markdown ?? "";
  const answerTokens = tokenize(trimmed);
  const referenceTokens = tokenize(reference);
  let overlap = 0;
  referenceTokens.forEach((token) => {
    if (answerTokens.has(token)) {
      overlap += 1;
    }
  });
  const overlapRatio =
    referenceTokens.size === 0 ? 0.4 : overlap / referenceTokens.size;

  const lengthScore =
    trimmed.length > 400 ? 9 : trimmed.length > 180 ? 8 : trimmed.length > 80 ? 6 : 4;
  const technical = Math.max(
    3,
    Math.min(10, Math.round(lengthScore * 0.45 + overlapRatio * 10 * 0.55)),
  );
  const problemSolving = Math.max(
    3,
    Math.min(10, Math.round(lengthScore * 0.55 + overlapRatio * 10 * 0.45)),
  );
  const mentionsComplexity = /o\(|time|space|complex/i.test(trimmed);
  const complexity = mentionsComplexity ? 8 : 5;
  const overall = Math.round((technical + problemSolving + complexity) / 3);

  return {
    overall,
    technical,
    problemSolving,
    complexity,
    strengths:
      overlapRatio > 0.25
        ? "Your write-up touches several ideas from a strong reference solution."
        : "You put a concrete approach on the page, which interviewers can discuss.",
    gaps:
      overlapRatio < 0.2
        ? "Cover edge cases and name the core data structure or pattern more explicitly."
        : "Tighten the explanation of trade-offs and failure modes.",
    suggestions: question.follow_ups[0]
      ? `Next, practice this follow-up: ${question.follow_ups[0]}`
      : "Compare your answer with the suggested solution and note one optimization.",
  };
}
