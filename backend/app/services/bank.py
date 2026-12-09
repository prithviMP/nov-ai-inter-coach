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


def _parse_json_list(raw: str):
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
        discussion_points=_parse_json_list(row["discussion_points"]),
        follow_ups=_parse_json_list(row["follow_ups"]),
    )


def pick_question(
    conn: sqlite3.Connection,
    category: str,
    difficulty: str,
    subtopic: Optional[str] = None,
) -> Optional[Question]:
    query = """
        SELECT *
        FROM questions
        WHERE category = ? AND difficulty = ?
    """
    params: list[str] = [category, difficulty]

    if subtopic:
        query += " AND subtopic = ?"
        params.append(subtopic)

    rows = conn.execute(query, params).fetchall()
    if not rows:
        return None

    return row_to_question(random.choice(rows))
