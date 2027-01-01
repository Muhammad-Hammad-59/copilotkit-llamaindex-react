# Findings: CopilotKit docs, LlamaIndex + React

Open doc defects for https://docs.copilotkit.ai/llamaindex (React pages), found by following each page verbatim in this harness. Page statuses come from the team QA status document (Flow A2), except #21 to #25, set from the CI probe of 2027-01-01.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/react-ui` 1.92.0 (npm latest), `@ag-ui/client` 1.0.5, `@ag-ui/llamaindex` 0.3.1, Next.js 16.4.5, React 19.3.0 · `llama-index` 0.14.26, `llama-index-protocols-ag-ui` 0.7.0, `llama-index-llms-openai` 0.9.1, `llama-index-llms-openai-like` 0.9.0, FastAPI 0.166.0 · Python 3.13 (uv), Node 20+ · Microsoft Windows 10 Home · docs snapshot 2026-12-10. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Components and surfaces](https://docs.copilotkit.ai/llamaindex/generative-ui/components)

**#1** The UI does not render with the documented setup.
- **Doc:** the runtime snippet registers a `BuiltInAgent`, not a `LlamaIndexAgent`; the LlamaIndex setup and how the page context reaches the agent are never shown.
- **Result (team status document):** ❌ "UI rendering fails with the documented setup but works after switching the runtime to LlamaIndexAgent." Not filmed.

### [Surfaces](https://docs.copilotkit.ai/llamaindex/generative-ui/components/surfaces)

**#2** Surfaces stay unchanged.
- **Result (team status document):** ❌ "the adapter doesn't pass the page context to the model, resulting in rejected UI operations and unchanged surfaces." Not filmed.

### [Catalogs](https://docs.copilotkit.ai/llamaindex/generative-ui/components/catalogs)

**#3** The catalog components do not render as documented.
- **Result (team status document):** ❌ "Not working" (no reason recorded in the document). Not filmed.

### [Standard catalog](https://docs.copilotkit.ai/llamaindex/generative-ui/components/standard-catalog)

**#4** Nothing renders.
- **Result (team status document):** ❌ "operations must be a JSON array of A2UI operation objects; nothing was rendered." Not filmed.

### [State and actions](https://docs.copilotkit.ai/llamaindex/generative-ui/components/state-and-actions)

**#5** The page's state and actions example does not work as documented.
- **Result (team status document):** ❌ "Not working" (no reason recorded in the document). Not filmed.

### [Transports](https://docs.copilotkit.ai/llamaindex/generative-ui/components/transports)

**#6** The transports example does not work as documented.
- **Result (team status document):** ❌ "Not working" (no reason recorded in the document). Not filmed.

### [Markdown mode](https://docs.copilotkit.ai/llamaindex/generative-ui/components/markdown-mode)

**#7** The markdown-mode example does not work as documented.
- **Result (team status document):** ❌ "Not working" (no reason recorded in the document). Not filmed.

### [Adopt from A2UI](https://docs.copilotkit.ai/llamaindex/generative-ui/components/from-a2ui)

**#8** Nothing renders.
- **Result (team status document):** ❌ "operations must be a JSON array of A2UI operation objects; nothing was rendered." Not filmed.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/llamaindex/generative-ui/a2ui/dynamic-schema)

**#9** A2UI rendering fails.
- **Doc:** the "hand it a model" block (`agent.py`) is LangGraph Python (`from ag_ui_langgraph import get_a2ui_tools`, `ChatOpenAI`), not LlamaIndex.
- **Result (team status document):** ❌ "the response is either an empty array or contains components missing required props … A2UI render error: Validation failed for component 'Column' (root): root: Unrecognized key(s) in object: 'props'." Not filmed.

### [Render agent state in your app](https://docs.copilotkit.ai/llamaindex/shared-state/rendering-in-app)

**#10** The agent state is not rendered as documented.
- **Result (team status document):** ❌ "Not Working" (no reason recorded in the document). Not filmed.

### [Agent Read-Only Context](https://docs.copilotkit.ai/llamaindex/shared-state/agent-readonly)

**#11** The agent does not use the read-only context as documented.
- **Result (team status document):** ❌ "Not Working" (no reason recorded in the document). Not filmed.

### [Governed Action Approval UI](https://docs.copilotkit.ai/llamaindex/human-in-the-loop/governed-actions)

**#12** Only a LangGraph implementation of the governed action is given; there is no LlamaIndex agent for it.
- **Doc:** the page's only agent (`agent.py`) uses `from langchain_core.tools import tool` and `from langgraph.types import interrupt`, and calls `deliver_email`, which is never defined (`backend/pages/governed_actions_agent.py`, kept verbatim, not run).
- **Result (team status document):** ❌ "Issue". Not filmed.

### [A2UI](https://docs.copilotkit.ai/llamaindex/generative-ui/a2ui)

**#21** The dashboard ends in a render error.
- **Error:** `A2UI render error: Validation failed for component 'Column' (root): root: Unrecognized key(s) in object: 'gap'`
- **Cause:** the model adds a `gap` prop that the strict `Row` / `Column` schemas reject. Related to #9.
- **Result:** ❌ both probe runs failed. Not filmed.

### [Open Generative UI](https://docs.copilotkit.ai/llamaindex/generative-ui/open-generative-ui)

**#22** The generated UI renders, then the run fails and the agent never replies.
- **Error:** `400 - Invalid parameter: messages with role 'tool' must be a response to a preceeding message with 'tool_calls'.`
- **Cause:** the follow-up request sends the tool result without the assistant's tool call (`_fix_tool_messages_copy` in the Code-tab agents' `_request_tools.py`).
- **Result:** ❌ both probe runs failed. Not filmed.

### [HITL Overview](https://docs.copilotkit.ai/llamaindex/human-in-the-loop)

**#23** The agent never replies after the user picks a time.
- **Error:** the same 400 as #22, once the card shows "Booked for …" (`_fix_tool_messages` in `hitl_in_chat_agent.py`).
- **Result:** ❌ both probe runs failed. Not filmed.

### [Components as Tools](https://docs.copilotkit.ai/llamaindex/generative-ui/tool-based)

**#24** The chart has no data and the card repeats.
- **Cause:** `llama-index-protocols-ag-ui` declares every frontend tool parameter to the model as a string, so the chart's `data` array is requested as text and `PieChart` shows "No data available". The tool result goes back as a user message, and the agent calls the chart again.
- **Result:** ❌ one prompt gave several empty cards (6 agent runs). Not filmed.

### [Slots (Subcomponents)](https://docs.copilotkit.ai/llamaindex/custom-look-and-feel/slots)

**#25** The page's own suggestion "Write a short sonnet about AI." gets an empty assistant message.
- **Likely cause (not confirmed):** the Code-tab agent has frontend tools such as `show_card` that this page never registers; if the model calls one, the run ends with nothing to show.
- **Result:** ❌ both probe runs ended with no reply and no error. Not filmed.

## Minor notes

- **#13** Quickstart: `main.py` hardcodes `port=8000` in `uvicorn.run` with no override (harness: 8790, marked `CHANGED`). The Next.js dev "N Issues" badge from `CopilotKitProvider`'s `Date.now()` is hidden (`devIndicators: false`, `HARNESS`).
- **#14** MCP Apps: the route's default `MCP_SERVER_URL` (`https://mcp.excalidraw.com`) redirects; the page's own `/mcp` URL is set through the doc's `MCP_SERVER_URL` override.
- **#15** Theming: the team document notes the dark-mode script causes a Next.js hydration error, the map example uses invalid tile URLs, and the CSS-vs-theme priority example does not show which value wins.
- **#16** Components as Tools shows the Frontend Tools `agent.py` (a `change_background` stub), not an agent for the page's chart components; the demo runs on the Code-tab agent (`gen_ui_tool_based_agent.py`).
- **#17** The Code-tab agents (`src/agents/agent.py`, quoted on Tool Call Rendering, Shared State and Sub-agents) import modules no page shows: `tools`, `agents._openai_models`, `agents.hitl_in_chat_agent`, `_shared.*`, and the `agent_server.py` that mounts each router (harness: `backend/showcase/`, copied from the showcase).
- **#18** Multi-Agent Flows: the only snippet is a provider with placeholders (`<copilot-runtime-url>`, `<the-name-of-the-agent>`); harness fills in the quickstart's values and adds a chat.
- **#19** State Inputs and Outputs: `YourMainContent` is called "a pseudo React component" and never mounted, and the page's `agent.py` replaces the quickstart's `main.py` (harness: own route `/api/copilotkit-state-io`, page agent on 8792).
- **#20** Frontend Tools, Shared State, State Inputs and Outputs, Tool Call Rendering (the page's own `agent.py`): the model line `OpenAI(model="gpt-6-luna")` has no `reasoning_effort`, so every run with a tool fails (OpenAI 400: "function tools conflict with the default 'reasoning_effort' in Chat Completions"). The quickstart sets it to `"none"`; the harness does the same on a `CHANGED` line, and the published agents stay in `backend/pages/verbatim/`.
