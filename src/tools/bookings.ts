import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { sendEmailTool } from "./email.js";

// in-memory demo store; swap for DB
type Appointment = {
  id: string;
  propertyId: string;
  customerName: string;
  phone?: string;
  email: string;
  isoDateTime: string; // ISO string
  notes?: string;
  status: "scheduled" | "cancelled" | "completed";
};
const APPOINTMENTS: Appointment[] = [];

export const bookAppointmentTool = tool(
  async ({ propertyId, customerName, email, phone, isoDateTime, notes }) => {
    const id = "apt_" + Math.random().toString(36).slice(2);
    const appt: Appointment = {
      id, propertyId, customerName, email, phone, isoDateTime, notes, status: "scheduled"
    };
    APPOINTMENTS.push(appt);

    // send confirmation (reuse tool logic)
    await sendEmailTool.invoke({
      to: email,
      subject: `Viewing booked for property ${propertyId}`,
      html: `<p>Hi ${customerName},</p>
<p>Your viewing is scheduled for <b>${new Date(isoDateTime).toLocaleString()}</b>.</p>
<p>Reference: ${id}</p>
<p>— Tamimi PEB</p>`
    });

    return JSON.stringify({ ok: true, appointmentId: id }, null, 2);
  },
  {
    name: "book_appointment",
    description:
      "Book a property viewing. Always ask the user for email and a preferred date/time before calling.",
    schema: z.object({
      propertyId: z.string(),
      customerName: z.string(),
      email: z.string().email(),
      phone: z.string().optional(),
      isoDateTime: z.string().refine((s) => !Number.isNaN(Date.parse(s)), "Must be ISO datetime"),
      notes: z.string().optional()
    })
  }
);

export const getAppointmentStatusTool = tool(
  async ({ appointmentId }) => {
    const appt = APPOINTMENTS.find((a) => a.id === appointmentId);
    if (!appt) return `No appointment with id ${appointmentId}`;
    return JSON.stringify(appt, null, 2);
  },
  {
    name: "get_appointment_status",
    description: "Check a previously booked appointment status.",
    schema: z.object({ appointmentId: z.string() })
  }
);
