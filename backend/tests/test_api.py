from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    db_path = tmp_path / "test_questions.db"
    monkeypatch.setattr(settings, "database_path", str(db_path))
    monkeypatch.setattr(
        type(settings),
        "database_file",
        property(lambda self: db_path),
    )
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
    assert dsa["description"]
    assert "arrays" in dsa["subtopics"]
    assert "graphs" in dsa["subtopics"]


def test_generate_match(client: TestClient):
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
    assert payload["source"] == "sqlite"
    assert payload["count_requested"] == 5
    assert payload["category"] == "dsa"
    assert payload["difficulty"] == "medium"
    questions = payload["questions"]
    assert 1 <= len(questions) <= 5
    ids = [q["id"] for q in questions]
    assert len(ids) == len(set(ids))
    assert all(q["category"] == "dsa" for q in questions)
    assert all("expected_concepts" in q for q in questions)


def test_generate_without_subtopic(client: TestClient):
    response = client.post(
        "/api/v1/questions/generate",
        json={"category": "core", "difficulty": "easy", "count": 5},
    )
    assert response.status_code == 200
    questions = response.json()["questions"]
    assert questions
    assert all(q["category"] == "core" for q in questions)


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
    payload = response.json()
    assert payload["error"]["code"] == "validation_error"
    assert payload["error"]["message"]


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


def test_no_match(client: TestClient, monkeypatch: pytest.MonkeyPatch):
    from app.api.v1 import questions as questions_module

    monkeypatch.setattr(questions_module, "pick_questions", lambda *args, **kwargs: [])
    response = client.post(
        "/api/v1/questions/generate",
        json={
            "category": "lld",
            "subtopic": "oop",
            "difficulty": "hard",
            "count": 5,
        },
    )
    assert response.status_code == 404
    assert response.json()["error"]["code"] == "no_match"


def test_generate_broadens_when_exact_thin(client: TestClient):
    response = client.post(
        "/api/v1/questions/generate",
        json={
            "category": "lld",
            "subtopic": "oop",
            "difficulty": "hard",
            "count": 5,
        },
    )
    assert response.status_code == 200
    questions = response.json()["questions"]
    assert questions
    assert all(q["category"] == "lld" for q in questions)
