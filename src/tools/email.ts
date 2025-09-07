import nodemailer from "nodemailer";
import { z } from "zod";
import { tool } from "@langchain/core/tools";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!,
    auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASS!
    }
});

export const sendEmailTool = tool(
    async ({ to, subject, html }) => {
        const info = await transporter.sendMail({
            from: process.env.FROM_EMAIL!,
            to, subject, html
        });
        return `Email queued/sent: ${info.messageId}`;
    },
    {
        name: "send_email",
        description:
            "Send an HTML email to a recipient (use for booking confirmations, updates, follow-ups).",
        schema: z.object({
            to: z.string().email(),
            subject: z.string().min(3).max(120),
            html: z.string().min(3)
        })
    }
);
