import sqlite3

from app.schemas.question import Category, TopicCategory, TopicsResponse

CATEGORY_META: dict[str, dict[str, str]] = {
    "dsa": {
        "label": "Data Structures & Algorithms",
        "description": "Coding patterns, complexity analysis, and problem-solving",
    },
    "lld": {
        "label": "Low-Level Design",
        "description": "Object modeling, SOLID, and design patterns",
    },
    "hld": {
        "label": "High-Level Design",
        "description": "Distributed systems, scalability, and architecture trade-offs",
    },
    "core": {
        "label": "Core CS & Tech",
        "description": "Operating systems, databases, networking, and languages",
    },
}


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

    categories = []
    for category_id, subtopics in grouped.items():
        meta = CATEGORY_META.get(
            category_id,
            {
                "label": category_id.upper(),
                "description": "",
            },
        )
        categories.append(
            TopicCategory(
                id=Category(category_id),
                label=meta["label"],
                description=meta["description"],
                subtopics=subtopics,
            )
        )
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
