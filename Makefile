# Uses python3.12 when it is installed, otherwise python3 (must be 3.12 or later).
PYTHON ?= $(shell command -v python3.12 2>/dev/null || command -v python3)

.PHONY: setup backend frontend verify docker-up docker-down
# Main path: no Docker. Run backend and frontend in two terminals.
setup:
	cd backend && $(PYTHON) -m venv .venv && .venv/bin/pip install -e ".[dev]"
	cd frontend && npm install

backend:
	cd backend && .venv/bin/uvicorn roombooker.api:app --reload --port 8000

frontend:
	cd frontend && npm run dev

# The one check for everything. Runs in CI too.
verify:
	cd backend && .venv/bin/ruff check . && .venv/bin/pytest -q
	cd frontend && npm test && npm run build

# Optional: the same app in containers, with PostgreSQL.
docker-up:
	docker compose up --build

docker-down:
	docker compose down
