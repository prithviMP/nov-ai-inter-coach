import type { Question } from "@/lib/api";

export type StubEvaluation = {
  overall: number;
  technical: number;
  problemSolving: number;
  complexity: number;
  strengths: string;
  gaps: string;
  suggestions: string;
  correct: boolean;
  selectedOptionId: string;
};

export function gradeMcq(
  selectedOptionId: string,
  question: Question,
): StubEvaluation {
  const correct = selectedOptionId === question.correct_option_id;
  const selected = question.options.find((option) => option.id === selectedOptionId);
  const correctOption = question.options.find(
    (option) => option.id === question.correct_option_id,
  );

  if (correct) {
    return {
      overall: 10,
      technical: 10,
      problemSolving: 10,
      complexity: 10,
      strengths: `Correct. You chose ${selectedOptionId}: ${selected?.text ?? ""}.`,
      gaps: "None for this question.",
      suggestions:
        question.explanation_markdown ??
        "Review the explanation and related concepts to reinforce the idea.",
      correct: true,
      selectedOptionId,
    };
  }

  return {
    overall: 2,
    technical: 2,
    problemSolving: 3,
    complexity: 2,
    strengths: "You committed to an answer, which is useful practice pressure.",
    gaps: `Incorrect. The right choice is ${question.correct_option_id}: ${correctOption?.text ?? ""}.`,
    suggestions:
      question.explanation_markdown ??
      "Re-read the stem, eliminate distractors, then revisit the core concept.",
    correct: false,
    selectedOptionId,
  };
}
