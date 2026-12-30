// ADDED: the State Inputs and Outputs page replaces the quickstart's main.py with its own agent.py
// (same FastAPI app, same /run path) and drives it as "my_agent". This harness keeps the quickstart
// agent too, so the page's agent runs on its own port and gets its own copy of the quickstart runtime
// route (app/api/copilotkit/[[...slug]]/route.ts), without the Intelligence options the page doesn't use.
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { LlamaIndexAgent } from "@ag-ui/llamaindex";

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new LlamaIndexAgent({ url: "http://localhost:8792/state-io/run" }), // CHANGED: backend/pages/state_io_agent.py (doc: http://localhost:8000/run)
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-state-io", // CHANGED: own path (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
