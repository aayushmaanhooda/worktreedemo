# Random Fortune

A tiny React + FastAPI app — built as a playground for learning `git worktree`.

## Backend (FastAPI)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API: http://localhost:8000/api/fortune

## Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173
