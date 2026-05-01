"use server";

import { Resend } from "resend";
import { buildEmailHtml } from "./EmailTemplate";

interface State {
    error: string | null;
    success: boolean;
}

export const sendEmail = async (prevState: State, formData: FormData): Promise<State> => {
    const firstname = formData.get("firstname") as string;
    const lastname  = formData.get("lastname")  as string;
    const email     = formData.get("email")     as string;
    const message   = formData.get("message")   as string;
    const name      = `${firstname} ${lastname}`.trim();

    if (!name || !email || !message) {
        return { error: "All fields are required.", success: false };
    }

    try {
        const resend = new Resend(process.env.RESEND_API_KEY);

        await resend.emails.send({
            from:    `Son Nguyen Portfolio <${process.env.RESEND_FROM_EMAIL}>`,
            to:      process.env.ADMIN_EMAIL!,
            replyTo: email,
            subject: `New message from ${name}`,
            html:    buildEmailHtml({ name, email, message }),
        });

        return { error: null, success: true };
    } catch (error) {
        console.error("[sendEmail]", error);
        return { error: "Failed to send email. Please try again.", success: false };
    }
};
