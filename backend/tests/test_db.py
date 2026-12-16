"""The database layer works before any tables exist."""
from roombooker.db import connect


def test_sqlite_connection_works_without_setup():
    db = connect("sqlite:///")
    assert db.kind == "sqlite"
    assert db.execute("SELECT 1").fetchone()[0] == 1


def test_placeholders_are_converted_for_postgres():
    from roombooker.db import DB
    fake = DB.__new__(DB)
    fake.kind = "postgres"
    assert fake._sql("SELECT ? , ?") == "SELECT %s , %s"
