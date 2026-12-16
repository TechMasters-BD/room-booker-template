"""One small database layer for SQLite (default) and PostgreSQL (optional).

DATABASE_URL picks the database:
  sqlite:///roombooker.db             the default, no setup needed
  postgresql://user:pass@host/dbname  used by the Docker setup

SQL is written once with ? placeholders. The layer converts them for
PostgreSQL. Keep the two schemas equivalent. The no-overlap rule must be enforced by
the database on both.
"""
import os
import sqlite3

SQLITE_SCHEMA = """
-- The walking skeleton (U1) adds the tables here.
"""

POSTGRES_SCHEMA: list[str] = [
    # The walking skeleton (U1) adds the same tables here, for PostgreSQL.
]


class DB:
    """A thin wrapper so the rules code does not care which database it is."""

    def __init__(self, conn, kind: str):
        self.conn, self.kind = conn, kind
        if kind == "postgres":
            import psycopg
            self.IntegrityError = psycopg.IntegrityError
        else:
            self.IntegrityError = sqlite3.IntegrityError

    def _sql(self, sql: str) -> str:
        return sql.replace("?", "%s") if self.kind == "postgres" else sql

    def execute(self, sql: str, params=()):
        return self.conn.execute(self._sql(sql), params)

    def executemany(self, sql: str, rows) -> None:
        cur = self.conn.cursor()
        cur.executemany(self._sql(sql), rows)

    def begin(self) -> None:
        self.conn.execute("BEGIN IMMEDIATE" if self.kind == "sqlite" else "BEGIN")

    def commit(self) -> None:
        self.conn.execute("COMMIT")

    def rollback(self) -> None:
        self.conn.execute("ROLLBACK")

    def close(self) -> None:
        self.conn.close()


def connect(url: str | None = None) -> DB:
    url = url or os.environ.get("DATABASE_URL", "sqlite:///roombooker.db")
    if url.startswith("postgres"):
        import psycopg
        conn = psycopg.connect(url, autocommit=True)
        db = DB(conn, "postgres")
        for stmt in POSTGRES_SCHEMA:
            db.execute(stmt)
        return db
    path = url.removeprefix("sqlite:///") or ":memory:"
    conn = sqlite3.connect(path, timeout=10, isolation_level=None,
                           check_same_thread=False)
    conn.execute("PRAGMA foreign_keys = ON")
    conn.executescript(SQLITE_SCHEMA)
    return DB(conn, "sqlite")
