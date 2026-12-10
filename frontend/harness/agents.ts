// ADDED: agent names the guide pages use but no doc step registers on the quickstart runtime.
// The Code tab's own runtime (the showcase's src/app/api/copilotkit/route.ts) registers these names
// on its shared agent server: `${AGENT_URL}/run` for the shared router, `${AGENT_URL}/<subpath>/run`
// for the specialized ones. The same mapping is applied here. AGENT_URL is the Code-tab routes' own
// override (frontend/.env.local: the showcase agent server on 8651; the doc's default 8000 is never used).
import { HttpAgent } from "@ag-ui/client";

const AGENT_URL = process.env.AGENT_URL || "http://localhost:8651"; // CHANGED: harness default (doc: http://localhost:8000)
const showcase = (subpath = "") => new HttpAgent({ url: `${AGENT_URL}${subpath}/run` });
const PAGES = "http://localhost:8652"; // ADDED: agents the guide pages' prose gives (backend/pages)
const QUICKSTART = "http://localhost:8650/run"; // ADDED: the quickstart agent, for pages that show no agent at all

export const harnessAgents: Record<string, HttpAgent> = {
  // Shared router (showcase sharedAgentNames)
  agentic_chat: showcase(), // prebuilt-components/chat
  "prebuilt-sidebar": showcase(), // prebuilt-components/sidebar
  "prebuilt-popup": showcase(), // prebuilt-components/popup
  "chat-customization-css": showcase(), // custom-look-and-feel/css
  "chat-slots": showcase(), // custom-look-and-feel/slots
  "headless-simple": showcase(), // custom-look-and-feel/headless-ui
  "tool-rendering": showcase(), // generative-ui/tool-rendering
  "tool-rendering-default-catchall": showcase(), // generative-ui/tool-rendering
  "tool-rendering-custom-catchall": showcase(), // generative-ui/tool-rendering
  "readonly-state-agent-context": showcase(), // shared-state/agent-readonly
  // Specialized routers (showcase specializedAgents)
  "agentic-chat-reasoning": showcase("/reasoning"), // custom-look-and-feel/reasoning-messages (reasoning-custom)
  "reasoning-default-render": showcase("/reasoning"), // generative-ui/reasoning (reasoning-default)
  "gen-ui-tool-based": showcase("/gen-ui-tool-based"), // generative-ui/tool-based
  "hitl-in-chat": showcase("/hitl-in-chat"), // human-in-the-loop
  subagents: showcase("/subagents"), // multi-agent/subagents
  // Agents the pages' own prose gives (backend/pages/server.py)
  frontend_tools: new HttpAgent({ url: `${PAGES}/frontend-tools/run` }), // frontend-tools (the page's agent.py)
  "shared-state-read-write": new HttpAgent({ url: `${PAGES}/shared-state/run` }), // shared-state (the page's two agent blocks)
  tool_rendering: new HttpAgent({ url: `${PAGES}/tool-rendering/run` }), // generative-ui/tool-rendering (the page's agent.py)
  // Pages that show no agent
  "my-agent": showcase("/multimodal"), // multimodal-attachments: never registered by the page; the showcase's vision agent
  programmatic_control: new HttpAgent({ url: QUICKSTART }), // programmatic-control (AgentTrigger's agentId; the page shows no agent)
};
