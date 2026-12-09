import json
import random
import sqlite3
from typing import Optional

from app.schemas.question import (
    Category,
    Difficulty,
    Example,
    ExpectedComplexity,
    Question,
    QuestionType,
)


def _parse_json_list(raw: str | None):
    if not raw:
        return []
    return json.loads(raw)


def row_to_question(row: sqlite3.Row) -> Question:
    examples_raw = _parse_json_list(row["examples"])
    examples = [Example(**item) for item in examples_raw]

    time_complexity = row["time_complexity"]
    space_complexity = row["space_complexity"]
    expected_complexity = None
    if time_complexity or space_complexity:
        expected_complexity = ExpectedComplexity(
            time=time_complexity,
            space=space_complexity,
        )

    keys = row.keys()
    expected_concepts = (
        _parse_json_list(row["expected_concepts"])
        if "expected_concepts" in keys
        else []
    )

    return Question(
        id=row["id"],
        category=Category(row["category"]),
        subtopic=row["subtopic"],
        difficulty=Difficulty(row["difficulty"]),
        type=QuestionType(row["type"]),
        title=row["title"],
        body_markdown=row["body_markdown"],
        constraints=_parse_json_list(row["constraints"]),
        examples=examples,
        hints=_parse_json_list(row["hints"]),
        reference_answer_markdown=row["reference_answer_markdown"],
        expected_complexity=expected_complexity,
        expected_concepts=expected_concepts,
        discussion_points=_parse_json_list(row["discussion_points"]),
        follow_ups=_parse_json_list(row["follow_ups"]),
    )


def _fetch(
    conn: sqlite3.Connection,
    category: str,
    difficulty: Optional[str] = None,
    subtopic: Optional[str] = None,
) -> list[sqlite3.Row]:
    query = "SELECT * FROM questions WHERE category = ?"
    params: list[str] = [category]
    if difficulty is not None:
        query += " AND difficulty = ?"
        params.append(difficulty)
    if subtopic is not None:
        query += " AND subtopic = ?"
        params.append(subtopic)
    return list(conn.execute(query, params).fetchall())


def pick_questions(
    conn: sqlite3.Connection,
    category: str,
    difficulty: str,
    count: int,
    subtopic: Optional[str] = None,
) -> list[Question]:
    selected: dict[str, sqlite3.Row] = {}

    stages: list[tuple[Optional[str], Optional[str]]] = []
    if subtopic:
        stages.append((difficulty, subtopic))
    stages.append((difficulty, None))
    stages.append((None, None))

    for stage_difficulty, stage_subtopic in stages:
        if len(selected) >= count:
            break
        rows = _fetch(conn, category, stage_difficulty, stage_subtopic)
        random.shuffle(rows)
        for row in rows:
            if row["id"] in selected:
                continue
            selected[row["id"]] = row
            if len(selected) >= count:
                break

    if not selected:
        return []

    questions = [row_to_question(row) for row in selected.values()]
    random.shuffle(questions)
    return questions[:count]
