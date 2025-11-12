# Sample Users App (React + FastAPI)

This repository contains a minimal example showing:
- React frontend that lists users in a table and lets you add/remove users.
- FastAPI backend with in-memory storage and endpoints for listing/adding/removing users.

## Run backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Run frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend expects backend at http://localhost:8000. CORS is enabled in the backend for localhost.
