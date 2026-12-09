import sqlite3

from app.schemas.question import Category, TopicCategory, TopicsResponse


def get_topics(conn: sqlite3.Connection) -> TopicsResponse:
    rows = conn.execute(
        """
        SELECT category, subtopic
        FROM questions
        GROUP BY category, subtopic
        ORDER BY category, subtopic
        """
    ).fetchall()

    grouped: dict[str, list[str]] = {}
    for row in rows:
        grouped.setdefault(row["category"], []).append(row["subtopic"])

    categories = [
        TopicCategory(id=Category(category_id), subtopics=subtopics)
        for category_id, subtopics in grouped.items()
    ]
    return TopicsResponse(categories=categories)


def is_known_subtopic(
    conn: sqlite3.Connection, category: str, subtopic: str
) -> bool:
    row = conn.execute(
        """
        SELECT 1
        FROM questions
        WHERE category = ? AND subtopic = ?
        LIMIT 1
        """,
        (category, subtopic),
    ).fetchone()
    return row is not None
