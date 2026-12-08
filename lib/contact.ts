// Shared by the browser form and the server action, so both validate identically.

export type ContactField = "name" | "email" | "message";

export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<ContactField, string>>;

export interface ContactState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: ContactErrors;
  values?: ContactValues;
}

export const initialContactState: ContactState = { status: "idle" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ContactValidation =
  | { ok: true; values: ContactValues }
  | { ok: false; errors: ContactErrors; values: ContactValues };

export function validateContact(formData: FormData): ContactValidation {
  const values: ContactValues = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: ContactErrors = {};

  if (values.name.length < 2) errors.name = "Please tell me your name.";
  else if (values.name.length > 80) errors.name = "That name is a bit long.";

  if (!EMAIL_RE.test(values.email) || values.email.length > 254) {
    errors.email = "Enter a valid email so I can reply.";
  }

  if (values.message.length < 10) {
    errors.message = "Say a little more (at least 10 characters).";
  } else if (values.message.length > 2000) {
    errors.message = "Keep it under 2000 characters.";
  }

  return Object.keys(errors).length
    ? { ok: false, errors, values }
    : { ok: true, values };
}
