"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { ToolRenderers } from "../tool-renderers"; // CHANGED: the doc's app/page.tsx lives at app/tool-rendering-docs/ (app/page.tsx is the quickstart)

export default function Page() {
  return (
    // Use the agent name you registered on CopilotRuntime
    <CopilotKit runtimeUrl="/api/copilotkit" agent="tool_rendering"> {/* CHANGED: agent name registered for the page's agent.py (doc: "default", "Use the agent name you registered") */}
      <ToolRenderers />
      <CopilotChat agentId="tool_rendering" /> {/* CHANGED: same agent name (doc: "default") */}
    </CopilotKit>
  );
}
