import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { model } from "../llm.js";
import { getAnalyticsTool } from "../tools/analytics.js";

export const analyticsAgent = createReactAgent({
    llm: model,
    name: "analytics",
    prompt:
        `You are Tamimi PEB analytics assistant.
Return KPI summaries clearly. Use get_analytics to answer. If user asks for trends, explain we provide snapshot counters in this demo.`,
    tools: [getAnalyticsTool]
});
