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
| GET | `/api/v1/topics` | Categories and subtopics from the bank |
| POST | `/api/v1/questions/generate` | Return one matching question |

## Render

`render.yaml` defines:

1. `interview-coach-api` — Python service, health check `/api/v1/health`
2. `interview-coach-web` — Node service for the Next.js app

Set these after the first deploy:

- API `FRONTEND_URL` → the web service public URL
- Web `NEXT_PUBLIC_API_BASE_URL` → `https://<api-service>.onrender.com/api/v1` (must be set before rebuild so it is baked into the client bundle)

SQLite is rebuilt from `schema.sql` and `seed.sql` whenever the database file is missing, which fits Render’s ephemeral free-tier disk.
