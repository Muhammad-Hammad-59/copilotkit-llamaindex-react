import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LlamaIndexAgent } from "@ag-ui/llamaindex";
import { harnessAgents } from "../../../../harness/agents"; // ADDED: guide-page agent names (no doc step registers them)

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new LlamaIndexAgent({ url: "http://localhost:8790/run" }), // CHANGED: harness port 8790 (doc: http://localhost:8000/run, no override given)
    ...harnessAgents, // ADDED: guide-page agents (harness/agents.ts)
  },
  // [!code highlight:9]
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Demo only: the browser sends no x-user-id header, so all visitors share
  // one "anonymous" history. Before you deploy, return the verified session user.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
