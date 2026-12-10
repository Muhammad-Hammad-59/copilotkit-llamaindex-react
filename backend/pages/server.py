# ADDED: one FastAPI process for the agents the guide pages' own prose gives (port 8652). Each page's
# agent.py is a standalone `get_ag_ui_workflow_router` router meant to replace the quickstart's
# main.py on port 8000; here each router is mounted under its own prefix so they run side by side,
# and the runtime reaches each at http://localhost:8652/<prefix>/run.
#   /frontend-tools  frontend_tools_agent.py (Frontend Tools page)
#   /state-io        state_io_agent.py (State Inputs and Outputs page)
from fastapi import FastAPI

import frontend_tools_agent
import state_io_agent

app = FastAPI(title="LlamaIndex page agents (harness)")
app.include_router(frontend_tools_agent.agentic_chat_router, prefix="/frontend-tools")
app.include_router(state_io_agent.agentic_chat_router, prefix="/state-io")


@app.get("/health")  # ADDED: readiness check for start-all.sh / CI
async def health() -> dict[str, str]:
    return {"status": "ok"}
