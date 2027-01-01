# Doc: https://docs.copilotkit.ai/llamaindex/frontend-tools, step "Add a stub for each frontend tool", agent.py verbatim except the CHANGED model line.
from typing import Annotated

from llama_index.llms.openai import OpenAI
from llama_index.protocols.ag_ui.router import get_ag_ui_workflow_router


def change_background(
    background: Annotated[str, "CSS background value. Prefer gradients."],
) -> str:
    """Change the background color/gradient of the chat area."""
    return f"Background changed to {background}"


agentic_chat_router = get_ag_ui_workflow_router(
    llm=OpenAI(model="gpt-6-luna", additional_kwargs={"reasoning_effort": "none"}),  # CHANGED: doc has no reasoning_effort; OpenAI 400 with tools (FINDINGS.md #20)
    frontend_tools=[change_background],
    system_prompt=(
        "You are a helpful assistant. "
        "Change the UI background when asked (via frontend tool)."
    ),
)
