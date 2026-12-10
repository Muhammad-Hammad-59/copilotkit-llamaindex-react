#!/usr/bin/env bash
# HARNESS: starts the LlamaIndex + React harness on its own ports (QA-RULES §4: never 3000/8000).
#   8650 quickstart agent (backend/main.py; doc command `uv run main.py`, doc port 8000 changed in main.py)
#        CHANGED: `--env-file .env`: the doc says `export OPENAI_API_KEY=...`; the key lives in backend/.env.
#   8651 showcase agent server (backend/showcase: the Code-tab agents; its own PORT override, doc default 8000)
#   8652 page agents the guide pages' own prose gives (backend/pages)
#   3400 Next.js frontend; Copilot Runtime at /api/copilotkit (AGENT_URL in frontend/.env.local)
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env main.py > ../logs/backend-8650.log 2>&1) &
# ── PAGE AGENTS: one line per page backend (ports 8651-8652)
(cd backend/showcase && PORT=8651 uv run --project .. --env-file ../.env python agent_server.py > ../../logs/backend-8651.log 2>&1) &  # Code-tab showcase agents
(cd backend/pages && uv run --project .. --env-file ../.env uvicorn server:app --host 0.0.0.0 --port 8652 > ../../logs/backend-8652.log 2>&1) &  # prose-snippet page agents
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3400.log 2>&1) &
wait
