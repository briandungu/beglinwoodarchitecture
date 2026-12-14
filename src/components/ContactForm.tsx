"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { validateContact as validate, type ContactErrors, type ContactField } from "@/lib/contact-validation";

export const projectTypes = [
  "House",
  "Apartments",
  "Hotel or lodge",
  "Office or fit-out",
  "Commercial",
  "Education",
  "Healthcare",
  "Careers / job application",
  "Something else",
];

type Field = ContactField;
type Errors = ContactErrors;
type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; delivered: boolean; name: string }
  | { state: "error"; message: string };

const fieldBase =
  "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-6 text-lg text-paper placeholder-transparent outline-none transition-colors focus:border-clay focus:ring-0 focus-visible:outline-none";

export default function ContactForm({ defaultType }: { defaultType?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (body.errors) setErrors(body.errors);
        throw new Error(body.error ?? "The message could not be sent.");
      }
      form.reset();
      setStatus({ state: "sent", delivered: Boolean(body.delivered), name: data.name.trim().split(" ")[0] });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "The message could not be sent." });
    }
  };

  const field = (name: Field | "phone", label: string, type = "text", required = true) => {
    const error = name !== "phone" ? errors[name] : undefined;
    const common = {
      id: name,
      name,
      placeholder: label,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${name}-error` : undefined,
      className: `${fieldBase} ${error ? "border-red-300" : "border-paper/25"}`,
    };
    return (
      <div className="relative">
        {name === "message" ? (
          <textarea {...common} rows={4} className={`${common.className} resize-none`} />
        ) : (
          <input {...common} type={type} autoComplete={name === "phone" ? "tel" : name} />
        )}
        <label
          htmlFor={name}
          className="pointer-events-none absolute left-0 top-0 text-xs uppercase tracking-[0.2em] text-paper/55 transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-0 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-clay-light"
        >
          {label}
          {!required && " (optional)"}
        </label>
        {error && (
          <p id={`${name}-error`} className="mt-2 text-sm text-red-300">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status.state === "sent" ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="border border-paper/15 p-10"
          >
            <p className="font-serif text-4xl">Thank you, {status.name}.</p>
            <p className="mt-4 max-w-md text-paper/70">
              {status.delivered
                ? "Your message has been sent to the studio. They will reply to the email address you gave."
                : "Your message passed every check, but email delivery is switched off on this demo copy of the site, so it was not sent. Set RESEND_API_KEY and CONTACT_TO_EMAIL to turn it on."}
            </p>
            <button
              type="button"
              onClick={() => setStatus({ state: "idle" })}
              className="mt-8 text-sm uppercase tracking-[0.2em] text-paper/70 hover:text-paper"
            >
              ← Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -20 }}
            className="grid gap-10 sm:grid-cols-2"
          >
            {field("name", "Your name")}
            {field("email", "Email address", "email")}
            {field("phone", "Phone", "tel", false)}
            <div className="relative">
              <label htmlFor="type" className="text-xs uppercase tracking-[0.2em] text-paper/55">
                Enquiry about
              </label>
              <select
                id="type"
                name="type"
                defaultValue={defaultType ?? projectTypes[0]}
                className="mt-2 w-full border-0 border-b border-paper/25 bg-transparent px-0 pb-3 text-lg text-paper outline-none focus:border-clay focus:ring-0 focus-visible:outline-none"
              >
                {projectTypes.map((t) => (
                  <option key={t} value={t} className="bg-ink">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">{field("message", "Tell us about your project")}</div>

            {/* Honeypot: invisible to people, tempting to spam bots. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            {status.state === "error" && (
              <p role="alert" className="text-sm text-red-300 sm:col-span-2">
                {status.message} You can also email{" "}
                <a className="underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                .
              </p>
            )}

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status.state === "sending"}
                className="group inline-flex items-center gap-4 self-start rounded-full bg-paper px-8 py-4 text-ink transition-colors duration-300 hover:bg-clay hover:text-paper disabled:cursor-wait disabled:opacity-60"
              >
                {status.state === "sending" ? "Sending…" : "Send enquiry"}
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </button>
              <p className="text-sm text-paper/60">Or call {contact.phones[0]}.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
