# LlamaIndex-React: CopilotKit docs QA (LlamaIndex, Python, React)

QA harness for https://docs.copilotkit.ai/llamaindex. Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/            LlamaIndex agents over AG-UI (FastAPI, uv)
  main.py           quickstart agent, port 8650 (doc: 8000)
  showcase/         Code-tab agents: the CopilotKit showcase's integrations/llamaindex agents, verbatim (port 8651)
  pages/            agents the guide pages' own prose gives (port 8652: /frontend-tools, /state-io, /shared-state, /tool-rendering)
frontend/           Next.js app (3400), one route per doc page; Copilot Runtime at /api/copilotkit*
  harness/agents.ts agent names the guide pages use but no doc step registers
autorecorder/       clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/       docs snapshot used by the drift check
assignment.json     per-page status, findings and clip links
start-all.sh        starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; `frontend/.env.local`: `AGENT_URL=http://localhost:8651` plus the keys in `.env.example`.
2. `cd backend && uv sync`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3400 (quickstart) or http://localhost:3400/<route>.
