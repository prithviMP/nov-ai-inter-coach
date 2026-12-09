from enum import Enum
from typing import Literal, Optional

from pydantic import BaseModel, Field


class Category(str, Enum):
    dsa = "dsa"
    lld = "lld"
    hld = "hld"
    core = "core"


class Difficulty(str, Enum):
    easy = "easy"
    medium = "medium"
    hard = "hard"


class QuestionType(str, Enum):
    mcq = "mcq"


class McqOption(BaseModel):
    id: str
    text: str


class Question(BaseModel):
    id: str
    category: Category
    subtopic: str
    difficulty: Difficulty
    type: QuestionType = QuestionType.mcq
    title: str
    body_markdown: str
    options: list[McqOption] = Field(min_length=2)
    correct_option_id: str
    explanation_markdown: Optional[str] = None
    hints: list[str] = Field(default_factory=list)
    expected_concepts: list[str] = Field(default_factory=list)


class GenerateRequest(BaseModel):
    category: Category
    difficulty: Difficulty
    count: Literal[5, 10, 15]
    subtopic: Optional[str] = None
    additional_instructions: Optional[str] = Field(default=None, max_length=500)


class GenerateResponse(BaseModel):
    source: str = "groq"
    category: Category
    subtopic: Optional[str] = None
    difficulty: Difficulty
    count_requested: int
    additional_instructions: Optional[str] = None
    questions: list[Question]


class EvaluateRequest(BaseModel):
    question: Question
    selected_option_id: str


class EvaluateResponse(BaseModel):
    overall: int = Field(ge=0, le=10)
    technical: int = Field(ge=0, le=10)
    problemSolving: int = Field(ge=0, le=10)
    complexity: int = Field(ge=0, le=10)
    strengths: str
    gaps: str
    suggestions: str
    correct: bool
    selectedOptionId: str


class TopicCategory(BaseModel):
    id: Category
    label: str
    description: str
    subtopics: list[str]


class TopicsResponse(BaseModel):
    categories: list[TopicCategory]


class HealthResponse(BaseModel):
    status: str


class ErrorDetail(BaseModel):
    code: str
    message: str


class ErrorResponse(BaseModel):
    error: ErrorDetail
