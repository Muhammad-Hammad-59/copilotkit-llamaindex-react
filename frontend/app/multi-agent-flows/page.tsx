"use client"; // ADDED: Next route needs a client component
// Doc: https://docs.copilotkit.ai/llamaindex/multi-agent-flows ("How does CopilotKit support this?").
// The page shows only the provider, with placeholders. ADDED: a chat inside it to talk to the agent.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    // [!code word:agent]
    <CopilotKit
      runtimeUrl="/api/copilotkit" // CHANGED: doc placeholder "<copilot-runtime-url>" (the quickstart runtime)
      agent="my_agent" // CHANGED: doc placeholder "<the-name-of-the-agent>" (the quickstart agent)
    >
      {/* Your application components */}
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
