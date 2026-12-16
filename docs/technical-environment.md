# Technical environment

## Stack
- Backend: Python 3.12, FastAPI, the standard library `sqlite3` module
- Frontend: React 18 with Vite, plain JavaScript (no TypeScript), Node.js 24
- Database: SQLite in development. PostgreSQL in the Docker deploy,
  chosen by `DATABASE_URL`. Use `roombooker/db.py` for every query
- Tests: pytest for the backend, Vitest and Testing Library for the frontend
- Lint: ruff for the backend
- One check for everything: `make verify`
- Deployment: Docker Compose on the team's mob laptop (PostgreSQL, the API
  and nginx on port 8080). No cloud account

## How the pieces connect
- Every API route starts with `/api`
- In development, Vite forwards `/api` to the backend on port 8000
- In Docker, nginx serves the frontend and forwards `/api` to the backend

## Rules
- The database must enforce that bookings never overlap, on SQLite and on
  PostgreSQL. Do not rely only on a check in Python before inserting.
  Two requests can arrive at once.
- Times are local office time, as ISO 8601 strings without a time zone.
- Every endpoint returns errors as JSON: `{"detail": "<message>"}`.
- The frontend shows the `detail` message to the user. A 409 must say
  clearly that the room is already booked.

## Prohibited
| Prohibited | Reason | Use instead |
|---|---|---|
| requests | One HTTP client only, with async support | httpx |
| An ORM for the booking rule | The rule must be visible in the schema | Plain SQL with a constraint |
| A CSS framework or UI kit | Keep the frontend small and readable | Plain CSS in `src/styles.css` |
| Docker for local development | Not every laptop has it | Docker only for the deploy, on the mob laptop |

## Example code
- Every API endpoint follows the health endpoint in `backend/roombooker/api.py`.
- Every frontend page follows `frontend/src/components/HealthBadge.jsx`.
