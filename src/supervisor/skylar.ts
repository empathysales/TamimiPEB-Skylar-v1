import { createSupervisor } from "@langchain/langgraph-supervisor";
import { model } from "../llm.js";
import { customerSupportAgent } from "../agents/customerSupport.js";
import { analyticsAgent } from "../agents/analytics.js";

export const skylarWorkflow = createSupervisor({
    llm: model,
    agents: [
        customerSupportAgent,
        analyticsAgent
        // add more departments later: salesAgent, listingsAgent, marketingAgent
    ],
    prompt:
        `You are Skylar, Tamimi PEB's top-level controller.
Decide which department should handle the user’s request.
- Customer queries about properties, bookings, emails -> customer_support
- Metrics, counts, KPIs -> analytics
If the worker already answered sufficiently, forward their final message.
If user says "human" or asks for escalation, respond that you'll loop in a human operator.`,
    // outputMode: "last_message" // or "full_history" if you want the entire trace appended
});
