from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.llm.groq_client import LlmError
from app.main import app
from app.schemas.question import (
    Category,
    Difficulty,
    EvaluateResponse,
    McqOption,
    Question,
    QuestionType,
)


def _sample_questions(count: int = 5) -> list[Question]:
    questions: list[Question] = []
    for index in range(count):
        questions.append(
            Question(
                id=f"q{index + 1}",
                category=Category.dsa,
                subtopic="arrays",
                difficulty=Difficulty.medium,
                type=QuestionType.mcq,
                title=f"Array Question {index + 1}",
                body_markdown=f"What is true about arrays? #{index + 1}",
                options=[
                    McqOption(id="A", text="Option A"),
                    McqOption(id="B", text="Option B"),
                    McqOption(id="C", text="Option C"),
                    McqOption(id="D", text="Option D"),
                ],
                correct_option_id="B",
                explanation_markdown="B is correct.",
                hints=["Think about indexing."],
                expected_concepts=["arrays"],
            )
        )
    return questions


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    db_path = tmp_path / "test_questions.db"
    monkeypatch.setattr(settings, "database_path", str(db_path))
    monkeypatch.setattr(
        type(settings),
        "database_file",
        property(lambda self: db_path),
    )
    monkeypatch.setattr(settings, "groq_api_key", "test-key")
    with TestClient(app) as test_client:
        yield test_client


def test_health(client: TestClient):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_topics(client: TestClient):
    response = client.get("/api/v1/topics")
    assert response.status_code == 200
    payload = response.json()
    category_ids = {item["id"] for item in payload["categories"]}
    assert category_ids == {"dsa", "lld", "hld", "core"}

    dsa = next(item for item in payload["categories"] if item["id"] == "dsa")
    assert dsa["label"]
    assert "arrays" in dsa["subtopics"]


def test_generate_mcq(client: TestClient, monkeypatch: pytest.MonkeyPatch):
    from app.api.v1 import questions as questions_module

    monkeypatch.setattr(
        questions_module,
        "generate_questions",
        lambda **kwargs: _sample_questions(kwargs["count"]),
    )
    response = client.post(
        "/api/v1/questions/generate",
        json={
            "category": "dsa",
            "subtopic": "arrays",
            "difficulty": "medium",
            "count": 5,
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["source"] == "groq"
    assert payload["count_requested"] == 5
    questions = payload["questions"]
    assert len(questions) == 5
    ids = [q["id"] for q in questions]
    assert len(ids) == len(set(ids))
    for question in questions:
        assert question["type"] == "mcq"
        assert question["category"] == "dsa"
        assert len(question["options"]) >= 2
        option_ids = {option["id"] for option in question["options"]}
        assert question["correct_option_id"] in option_ids


def test_generate_without_subtopic(client: TestClient, monkeypatch: pytest.MonkeyPatch):
    from app.api.v1 import questions as questions_module

    def fake_generate(**kwargs):
        questions = _sample_questions(kwargs["count"])
        return [
            question.model_copy(
                update={
                    "category": Category.core,
                    "subtopic": "os",
                    "difficulty": Difficulty.easy,
                }
            )
            for question in questions
        ]

    monkeypatch.setattr(questions_module, "generate_questions", fake_generate)
    response = client.post(
        "/api/v1/questions/generate",
        json={"category": "core", "difficulty": "easy", "count": 5},
    )
    assert response.status_code == 200
    questions = response.json()["questions"]
    assert questions
    assert all(q["type"] == "mcq" for q in questions)


def test_generate_count_required(client: TestClient):
    response = client.post(
        "/api/v1/questions/generate",
        json={"category": "dsa", "difficulty": "easy"},
    )
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "validation_error"


def test_validation_error_unknown_category(client: TestClient):
    response = client.post(
        "/api/v1/questions/generate",
        json={"category": "frontend", "difficulty": "easy", "count": 5},
    )
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "validation_error"


def test_validation_error_unknown_subtopic(client: TestClient):
    response = client.post(
        "/api/v1/questions/generate",
        json={
            "category": "dsa",
            "subtopic": "quantum-computing",
            "difficulty": "easy",
            "count": 5,
        },
    )
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "validation_error"


def test_generate_llm_unavailable(client: TestClient, monkeypatch: pytest.MonkeyPatch):
    from app.api.v1 import questions as questions_module

    def boom(**kwargs):
        raise LlmError(code="llm_unavailable", message="Groq is temporarily unavailable")

    monkeypatch.setattr(questions_module, "generate_questions", boom)
    response = client.post(
        "/api/v1/questions/generate",
        json={
            "category": "lld",
            "subtopic": "oop",
            "difficulty": "hard",
            "count": 5,
        },
    )
    assert response.status_code == 503
    assert response.json()["error"]["code"] == "llm_unavailable"


def test_evaluate_correct(client: TestClient, monkeypatch: pytest.MonkeyPatch):
    from app.api.v1 import answers as answers_module

    question = _sample_questions(1)[0]

    def fake_evaluate(q: Question, selected_option_id: str) -> EvaluateResponse:
        return EvaluateResponse(
            overall=9,
            technical=9,
            problemSolving=8,
            complexity=8,
            strengths="Solid choice.",
            gaps="None for this question.",
            suggestions=q.explanation_markdown or "Keep practicing.",
            correct=selected_option_id == q.correct_option_id,
            selectedOptionId=selected_option_id,
        )

    monkeypatch.setattr(answers_module, "evaluate_answer", fake_evaluate)
    response = client.post(
        "/api/v1/answers/evaluate",
        json={
            "question": question.model_dump(mode="json"),
            "selected_option_id": "B",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["correct"] is True
    assert payload["selectedOptionId"] == "B"
    assert payload["overall"] == 9


def test_evaluate_incorrect(client: TestClient, monkeypatch: pytest.MonkeyPatch):
    from app.api.v1 import answers as answers_module

    question = _sample_questions(1)[0]

    def fake_evaluate(q: Question, selected_option_id: str) -> EvaluateResponse:
        return EvaluateResponse(
            overall=3,
            technical=2,
            problemSolving=3,
            complexity=2,
            strengths="You committed to an answer.",
            gaps="Wrong option.",
            suggestions=q.explanation_markdown or "Review the concept.",
            correct=selected_option_id == q.correct_option_id,
            selectedOptionId=selected_option_id,
        )

    monkeypatch.setattr(answers_module, "evaluate_answer", fake_evaluate)
    response = client.post(
        "/api/v1/answers/evaluate",
        json={
            "question": question.model_dump(mode="json"),
            "selected_option_id": "A",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["correct"] is False
    assert payload["selectedOptionId"] == "A"
    assert payload["overall"] <= 5


def test_evaluate_invalid_option(client: TestClient):
    question = _sample_questions(1)[0]
    response = client.post(
        "/api/v1/answers/evaluate",
        json={
            "question": question.model_dump(mode="json"),
            "selected_option_id": "Z",
        },
    )
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "validation_error"
