# Doc: generative-ui/tool-rendering ("The backend tool definition", agent.py), verbatim except the CHANGED model line.
from llama_index.llms.openai import OpenAI
from llama_index.protocols.ag_ui.router import get_ag_ui_workflow_router


def get_weather(location: str) -> str:
    """Get the weather for a given location."""
    return f"The weather in {location} is sunny and 70 degrees."


agentic_chat_router = get_ag_ui_workflow_router(
    llm=OpenAI(model="gpt-6-luna", additional_kwargs={"reasoning_effort": "none"}),  # CHANGED: doc has no reasoning_effort; OpenAI 400 with tools (FINDINGS.md #20)
    backend_tools=[get_weather],
    system_prompt="You are a helpful AI assistant with access to various tools and capabilities.",
)
