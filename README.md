# AI Interview Coach

Minimal MVP: pick a category, optional subtopic, and difficulty, then generate one interview question from a SQLite question bank.

- **Frontend:** Next.js placeholder UI
- **Backend:** FastAPI + SQLite (stdlib `sqlite3`)
- **Hosting:** two free Render web services

## Local setup

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

App: http://localhost:3000

### Tests

```bash
cd backend
source .venv/bin/activate
pytest
```

## API

| Method | Path | Purpose |
| ------ | ---- | ------- |
| GET | `/api/v1/health` | Liveness |
| GET | `/api/v1/topics` | Categories, labels, and subtopics from the bank |
| POST | `/api/v1/questions/generate` | Return up to 5, 10, or 15 matching questions |

If the question schema changes locally, delete `backend/questions.db` so startup can rebuild from `schema.sql` and `seed.sql`.

## Render

`render.yaml` defines:

1. `interview-coach-api` — Python service, health check `/api/v1/health`
2. `interview-coach-web` — Node service for the Next.js app

The Blueprint copies the API service’s public URL into `NEXT_PUBLIC_API_BASE_URL` before the web build. The browser calls that origin plus `/api/v1`. The API allows the local `FRONTEND_URL` and any `https://*.onrender.com` origin.

SQLite is rebuilt from `schema.sql` and `seed.sql` whenever the database file is missing, which fits Render’s ephemeral free-tier disk.
