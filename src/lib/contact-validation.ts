// Shared by the form (instant feedback) and the API route (the real check).

export type ContactField = "name" | "email" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

export const LIMITS = { name: 120, email: 200, phone: 40, type: 60, message: 5000 } as const;

export function validateContact(data: Record<string, unknown>): ContactErrors {
  const str = (k: string) => (typeof data[k] === "string" ? (data[k] as string).trim() : "");
  const errors: ContactErrors = {};

  const name = str("name");
  if (!name) errors.name = "Tell us your name.";
  else if (name.length > LIMITS.name) errors.name = "That name is too long.";

  const email = str("email");
  if (!email) errors.email = "We need an email address to reply to.";
  else if (email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "That email address looks incomplete.";

  const message = str("message");
  if (message.length < 10) errors.message = "A sentence or two about the project helps us reply properly.";
  else if (message.length > LIMITS.message) errors.message = "Please keep the message under 5,000 characters.";

  return errors;
}
