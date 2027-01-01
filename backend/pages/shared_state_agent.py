# Doc: shared-state ("Reading agent state", steps 1 and 2: src/agents/shared_state_read_write_agent.py).
# The page's two blocks, verbatim except the CHANGED model line. The page shows the router first and set_notes second; set_notes
# has to exist before the router uses it, so the blocks are joined in that order.
from typing import Annotated, Any  # ADDED: used by set_notes, never imported on the page

from llama_index.core.workflow import Context  # ADDED: used by set_notes, never imported on the page
from llama_index.llms.openai import OpenAI
from llama_index.protocols.ag_ui.router import get_ag_ui_workflow_router

# ADDED: SYSTEM_PROMPT is used by the router but never defined on the page; the showcase's prompt.
SYSTEM_PROMPT = (
    "You are a helpful, concise assistant.\n\n"
    "The user's preferences are supplied via shared state and exposed to "
    "you in the `<state>...</state>` block of the most recent user "
    "message. The state has shape:\n"
    "  preferences: { name, tone, language, interests }\n"
    "  notes: list[str]\n\n"
    "Always respect the preferences:\n"
    "  - Address the user by name when set.\n"
    "  - Match the requested tone (formal / casual / playful).\n"
    "  - Reply in the requested language.\n"
    "  - Tailor suggestions to listed interests.\n\n"
    "When the user asks you to remember something, or when you observe "
    "something worth surfacing in the UI, call `set_notes` with the FULL "
    "updated list of short note strings (existing notes + any new notes). "
    "Each note must be < 120 chars. Always pass the full list, never a "
    "diff."
)


async def set_notes(
    ctx: Context,
    notes: Annotated[
        list[str],
        "The COMPLETE updated list of notes (existing notes + new notes). "
        "Always pass the full list, never a diff. Each note < 120 chars.",
    ],
) -> str:
    """Replace the agent-authored notes array in shared state.

    Use this whenever the user asks you to "remember" something, or when
    you have an observation worth surfacing in the UI's notes panel.
    """
    state: dict[str, Any] = await ctx.store.get("state", default={})
    # Mutate in place so the router's post-tool StateSnapshotWorkflowEvent
    # carries the new value to the UI.
    state["notes"] = list(notes)
    await ctx.store.set("state", state)
    return f"Notes updated. {len(notes)} note(s) saved."


shared_state_read_write_router = get_ag_ui_workflow_router(
    llm=OpenAI(model="gpt-6-luna", additional_kwargs={"reasoning_effort": "none"}),  # CHANGED: doc has no reasoning_effort; OpenAI 400 with tools (FINDINGS.md #20)
    frontend_tools=[],
    backend_tools=[set_notes],
    system_prompt=SYSTEM_PROMPT,
    initial_state={
        "preferences": {
            "name": "",
            "tone": "casual",
            "language": "English",
            "interests": [],
        },
        "notes": [],
    },
)
