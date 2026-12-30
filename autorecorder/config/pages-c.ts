/**
 * Group C pages (shared state, HITL, WebMCP, LlamaIndex agent capabilities, sub-agents) of
 * https://docs.copilotkit.ai/llamaindex. Agents: frontend/harness/agents.ts, backend/pages (8792).
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: "Shared State - read and write", videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/pages/shared_state_agent.py', startLine: 1, endLine: 66,
    extraTabs: [
      { filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 40, endLine: 97 },
    ],
    prompt: "Remember that I love hiking. Also, what is my name?",
    waitAfterPromptMs: 20000,
  },
  {
    id: 'rendering-in-app', name: "Shared State - Render agent state in your app", videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app/harness',
    ideFile: 'frontend/components/Canvas.tsx', startLine: 20, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: "Hi! What can you see?",
  },
  {
    id: 'agent-readonly', name: "Shared State - Agent Read-Only Context", videoName: 'AgentReadOnly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74,
    prompt: "What do you know about me from my context?",
  },
  {
    id: 'human-in-the-loop', name: "Human in the Loop - useHumanInTheLoop", videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 45, endLine: 77,
    extraTabs: [
      { filePath: 'frontend/app/hitl-in-chat/time-picker-card.tsx', startLine: 1, endLine: 60 },
      { filePath: 'backend/showcase/agents/hitl_in_chat_agent.py', startLine: 380, endLine: 426 },
    ],
    prompt: "Please book an intro call with the sales team to discuss pricing.",
  },
  {
    id: 'governed-actions', name: "Human in the Loop - Governed Actions", videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 20, endLine: 60,
    extraTabs: [
      { filePath: 'backend/pages/governed_actions_agent.py', startLine: 1, endLine: 36 },
    ],
    prompt: "Send an email to bob@example.com saying the invoice is paid. Ask for approval first with approve_governed_action (verdict require_approval).",
  },
  {
    id: 'webmcp', name: "Browser Agents - WebMCP", videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 31,
    prompt: "Which of my orders are shipped?",
  },
  {
    id: 'state-io', name: "LlamaIndex - State Inputs and Outputs", videoName: 'StateInputsOutputs',
    docPath: 'shared-state/workflow-execution', route: 'state-io',
    ideFile: 'frontend/app/state-io/page.tsx', startLine: 1, endLine: 95,
    extraTabs: [
      { filePath: 'backend/pages/state_io_agent.py', startLine: 1, endLine: 97 },
    ],
    prompt: "What's the capital of France?",
  },
  {
    id: 'multi-agent-flows', name: "LlamaIndex - Multi-Agent Flows", videoName: 'MultiAgentFlows',
    docPath: 'multi-agent-flows', route: 'multi-agent-flows',
    ideFile: 'frontend/app/multi-agent-flows/page.tsx', startLine: 1, endLine: 19,
    prompt: "Say hi in five words.",
  },
  {
    id: 'subagents', name: "Multi-Agent - Sub-Agents", videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'backend/showcase/agents/subagents_agent.py', startLine: 1, endLine: 120,
    extraTabs: [
      { filePath: 'frontend/app/subagents/page.tsx', startLine: 1, endLine: 111 },
    ],
    prompt: "Write a short blog post about why cats are great.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'tool-rendering-docs', name: "Generative UI - Tool Rendering (the page's own example)", videoName: 'ToolRenderingDocs',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-docs',
    ideFile: 'frontend/app/tool-renderers.tsx', startLine: 1, endLine: 68,
    extraTabs: [
      { filePath: 'frontend/app/tool-rendering-docs/page.tsx', startLine: 1, endLine: 14 },
      { filePath: 'frontend/components/weather-card.tsx', startLine: 1, endLine: 45 },
      { filePath: 'backend/pages/tool_rendering_agent.py', startLine: 1, endLine: 15 },
    ],
    prompt: "What's the weather in San Francisco?",
  },
];
