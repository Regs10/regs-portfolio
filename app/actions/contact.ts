"use server";

import { validateContact, type ContactState } from "@/lib/contact";

const DEFAULT_FROM = "Portfolio <onboarding@resend.dev>";

export async function sendMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: real visitors never see this field, bots fill it in.
  // Pretend it worked so they don't retry.
  if (String(formData.get("company") ?? "").length > 0) {
    return {
      status: "success",
      values: { name: "visitor", email: "your inbox", message: "Message sent." },
    };
  }

  const result = validateContact(formData);
  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values: result.values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? DEFAULT_FROM;

  if (!apiKey || !to) {
    return {
      status: "error",
      message:
        "The contact form isn't set up yet. Please email me directly instead.",
      values: result.values,
    };
  }

  const { name, email, message } = result.values;
  const safeName = name.replace(/[\r\n]+/g, " ");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${safeName}`,
        text: `${message}\n\n— ${safeName} <${email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return {
        status: "error",
        message: "Couldn't send that just now. Please try again in a moment.",
        values: result.values,
      };
    }
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      status: "error",
      message: "Couldn't send that just now. Please try again in a moment.",
      values: result.values,
    };
  }

  return { status: "success", values: result.values };
}
