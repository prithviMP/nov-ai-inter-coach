import sqlite3
from pathlib import Path

DB_DIR = Path(__file__).resolve().parent
REQUIRED_COLUMNS = {
    "id",
    "category",
    "subtopic",
    "difficulty",
    "type",
    "title",
    "body_markdown",
    "constraints",
    "examples",
    "hints",
    "reference_answer_markdown",
    "time_complexity",
    "space_complexity",
    "discussion_points",
    "follow_ups",
    "expected_concepts",
}


def connect(database_path: Path) -> sqlite3.Connection:
    database_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(database_path), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def _executescript(conn: sqlite3.Connection, sql_path: Path) -> None:
    conn.executescript(sql_path.read_text(encoding="utf-8"))
    conn.commit()


def _table_columns(conn: sqlite3.Connection) -> set[str]:
    rows = conn.execute("PRAGMA table_info(questions)").fetchall()
    return {row["name"] for row in rows}


def _needs_rebuild(conn: sqlite3.Connection) -> bool:
    columns = _table_columns(conn)
    if not columns:
        return True
    if not REQUIRED_COLUMNS.issubset(columns):
        return True
    row = conn.execute("SELECT COUNT(*) AS count FROM questions").fetchone()
    return row is None or row["count"] == 0


def init_db(conn: sqlite3.Connection) -> None:
    if _table_columns(conn) and not REQUIRED_COLUMNS.issubset(_table_columns(conn)):
        conn.execute("DROP TABLE IF EXISTS questions")
        conn.commit()
    _executescript(conn, DB_DIR / "schema.sql")
    row = conn.execute("SELECT COUNT(*) AS count FROM questions").fetchone()
    if row is None or row["count"] == 0:
        _executescript(conn, DB_DIR / "seed.sql")


def ensure_db(database_path: Path) -> sqlite3.Connection:
    conn = connect(database_path)
    if _needs_rebuild(conn):
        init_db(conn)
    return conn
