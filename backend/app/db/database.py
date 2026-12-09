import sqlite3
from pathlib import Path

DB_DIR = Path(__file__).resolve().parent


def connect(database_path: Path) -> sqlite3.Connection:
    database_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(database_path), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def _executescript(conn: sqlite3.Connection, sql_path: Path) -> None:
    conn.executescript(sql_path.read_text(encoding="utf-8"))
    conn.commit()


def init_db(conn: sqlite3.Connection) -> None:
    _executescript(conn, DB_DIR / "schema.sql")
    row = conn.execute("SELECT COUNT(*) AS count FROM questions").fetchone()
    if row is None or row["count"] == 0:
        _executescript(conn, DB_DIR / "seed.sql")


def ensure_db(database_path: Path) -> sqlite3.Connection:
    created = not database_path.exists()
    conn = connect(database_path)
    if created:
        init_db(conn)
    else:
        _executescript(conn, DB_DIR / "schema.sql")
        row = conn.execute("SELECT COUNT(*) AS count FROM questions").fetchone()
        if row is None or row["count"] == 0:
            _executescript(conn, DB_DIR / "seed.sql")
    return conn
