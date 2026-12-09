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
    coding = "coding"
    design = "design"
    concept = "concept"


class Example(BaseModel):
    input: str
    output: str
    explanation: str = ""


class ExpectedComplexity(BaseModel):
    time: Optional[str] = None
    space: Optional[str] = None


class Question(BaseModel):
    id: str
    category: Category
    subtopic: str
    difficulty: Difficulty
    type: QuestionType
    title: str
    body_markdown: str
    constraints: list[str] = Field(default_factory=list)
    examples: list[Example] = Field(default_factory=list)
    hints: list[str] = Field(default_factory=list)
    reference_answer_markdown: Optional[str] = None
    expected_complexity: Optional[ExpectedComplexity] = None
    expected_concepts: list[str] = Field(default_factory=list)
    discussion_points: list[str] = Field(default_factory=list)
    follow_ups: list[str] = Field(default_factory=list)


class GenerateRequest(BaseModel):
    category: Category
    difficulty: Difficulty
    count: Literal[5, 10, 15]
    subtopic: Optional[str] = None
    additional_instructions: Optional[str] = Field(default=None, max_length=500)


class GenerateResponse(BaseModel):
    source: str = "sqlite"
    category: Category
    subtopic: Optional[str] = None
    difficulty: Difficulty
    count_requested: int
    additional_instructions: Optional[str] = None
    questions: list[Question]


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
