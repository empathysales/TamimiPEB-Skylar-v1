import readline from "node:readline";
import { skylarWorkflow } from "./supervisor/skylar.js";
import { MemorySaver } from "@langchain/langgraph";
import { recordMetric } from "./tools/analytics.js";
import "dotenv/config";

process.on("unhandledRejection", (r) => {
    console.error("\nUNHANDLED REJECTION:\n", r);
});

process.on("uncaughtException", (e) => {
    console.error("\nUNCAUGHT EXCEPTION:\n", e);
});

const checkpointer = new MemorySaver(); // use SQLite/Postgres for real persistence

// Compile Skylar graph (with memory)
const app = skylarWorkflow.compile({ checkpointer }); //   thread_id is required when invoking

// Simple CLI chat loop to test locally
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const THREAD_ID = "demo-thread-1"; // generate per user/session in a server
console.log("Skylar is ready. Type your message (Ctrl+C to exit).");

function ask() {
  rl.question("> ", async (input) => {
    if (!input.trim()) return ask();
    try {
      const result = await app.invoke(
        { messages: [{ role: "user", content: input }] },
        { configurable: { thread_id: "demo-thread-1" } }
      );
      // print last message, whatever shape it is
      const last = result.messages?.[result.messages.length - 1];
      const text =
        typeof last?.content === "string"
          ? last.content
          : JSON.stringify(last?.content ?? "", null, 2);

      console.log("\n" + text + "\n");
    } catch (err) {
      console.error("Error in app.invoke:", err);
    }
    ask();
  });
}
ask();

//   Hi Skylar, I’m looking for a 2BR in Dubai Marina under 2.5M.
//   Book a viewing for property p1 for Friday 15:00, email john@example.com
//   What are our analytics from the last 30 days?
