# KEPT AS PUBLISHED, not run (FINDINGS.md #20: no reasoning_effort, OpenAI 400); the served copy is ../tool_rendering_agent.py. Doc: generative-ui/tool-rendering ("The backend tool definition", agent.py), verbatim.
from llama_index.llms.openai import OpenAI
from llama_index.protocols.ag_ui.router import get_ag_ui_workflow_router


def get_weather(location: str) -> str:
    """Get the weather for a given location."""
    return f"The weather in {location} is sunny and 70 degrees."


agentic_chat_router = get_ag_ui_workflow_router(
    llm=OpenAI(model="gpt-6-luna"),
    backend_tools=[get_weather],
    system_prompt="You are a helpful AI assistant with access to various tools and capabilities.",
)
