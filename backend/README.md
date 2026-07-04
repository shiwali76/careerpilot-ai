# CareerPilot CrewAI Backend

This backend exposes a secure FastAPI endpoint that forwards requests to your CrewAI deployment.

## Setup

1. Create a local `.env` from the example:

```bash
cp backend/.env.example backend/.env
```

2. Set your CrewAI values:

- `CREWAI_BEARER_TOKEN` — your bearer token from the CrewAI AMP dashboard
- `CREWAI_CREW_URL` — `https://careerpilot-ai-multi-agent-career-coach-v1--e1ab32c4.crewai.com`

3. Install dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

4. Run the backend:

```bash
uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

## Endpoints

- `POST /analyze` — accepts `multipart/form-data` and starts the CrewAI execution
- `GET /analyze/status/{task_id}` — polls CrewAI execution status
- `GET /healthz` — health check
