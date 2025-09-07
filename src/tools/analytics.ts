import { z } from "zod";
import { tool } from "@langchain/core/tools";

// ultra-simple rolling counters; replace with DB or warehouse later
const METRICS = {
    completedChats: 0,
    positiveInteractions: 0,
    toolErrors: 0
};

export function recordMetric(name: keyof typeof METRICS, amount = 1) {
    METRICS[name] += amount;
}

export const getAnalyticsTool = tool(
    async ({ sinceDays }) => {
        // ignoring sinceDays in this demo; wire to DB timestamps in production
        return JSON.stringify({ sinceDays, ...METRICS }, null, 2);
    },
    {
        name: "get_analytics",
        description: "Return analytics counters (completed chats, positive interactions, errors).",
        schema: z.object({ sinceDays: z.number().int().min(1).max(365).default(30) })
    }
);
