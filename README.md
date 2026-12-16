# Room Booker: workshop starter

A small room-booking web app: React frontend, FastAPI backend, SQLite.
This starter has the plumbing only. The workshop builds every feature.

## Run it (no Docker needed)

You need Python 3.12 or later, Node.js 24, Git and make.

```bash
make setup          # installs backend and frontend dependencies
make backend        # terminal 1: API on http://localhost:8000
make frontend       # terminal 2: app on http://localhost:5173
make verify         # every check: lint, backend tests, frontend tests, build
```

Open http://localhost:5173. The badge should say "API connected".

## Docker: the deploy

If Docker is installed, `make docker-up` runs the same app with PostgreSQL.
Open http://localhost:8080. Each team's mob laptop uses this to deploy in Build 6.

## What is here

| Path | What it is |
|---|---|
| `backend/roombooker/api.py` | FastAPI app with one route, `/api/health` |
| `backend/roombooker/db.py` | Database connection for SQLite and PostgreSQL. No tables yet |
| `frontend/src/` | React app shell with a health badge |
| `docs/vision.md`, `docs/technical-environment.md` | The two inputs for AI-DLC |
| `.claude/` | Claude Code settings and the assertion hook |
| `docker-compose.yml`, `*/Dockerfile` | Optional containers |
| `.github/workflows/ci.yml` | Optional CI for the stretch goal |
| `docs/DEPLOY.md` | Optional deploy runbook for the stretch goal |
