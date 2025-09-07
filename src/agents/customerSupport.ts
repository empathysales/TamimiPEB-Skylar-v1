import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { model } from "../llm.js";
import { searchPropertiesTool, getPropertyByIdTool } from "../tools/db.js";
import { bookAppointmentTool, getAppointmentStatusTool } from "../tools/bookings.js";
import { sendEmailTool } from "../tools/email.js";

export const customerSupportAgent = createReactAgent({
    llm: model,
    name: "customer_support",
    prompt:
        `You are Tamimi PEB's customer support assistant.
- Help users discover properties, answer questions clearly, and NEVER invent details not in tools.
- For property search, call search_properties with filters inferred from user text.
- If user wants a viewing, call book_appointment. Always confirm email & datetime.
- For confirmations/updates, call send_email.
- If asked about an existing viewing, call get_appointment_status.
Return concise, friendly answers.`,
    tools: [
        searchPropertiesTool,
        getPropertyByIdTool,
        bookAppointmentTool,
        getAppointmentStatusTool,
        sendEmailTool
    ]
});
