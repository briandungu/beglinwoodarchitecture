import { LIMITS, validateContact } from "@/lib/contact-validation";

/**
 * Receives enquiries from the contact form, checks them again on the server and
 * emails them to the studio with Resend (https://resend.com).
 *
 * Environment (see .env.example):
 *   RESEND_API_KEY      Resend API key. Without it, the form runs in demo mode.
 *   CONTACT_TO_EMAIL    Inbox that receives enquiries.
 *   CONTACT_FROM_EMAIL  Verified sender, e.g. "Website <web@yourdomain.com>".
 */

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden "company" field; accept quietly and drop the message.
  if (clip(body.company, 200)) return Response.json({ ok: true, delivered: false });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages in a short time. Please try again later." }, { status: 429 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const enquiry = {
    name: clip(body.name, LIMITS.name),
    email: clip(body.email, LIMITS.email),
    phone: clip(body.phone, LIMITS.phone) || "-",
    type: clip(body.type, LIMITS.type) || "General",
    message: clip(body.message, LIMITS.message),
  };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    // Demo mode: the enquiry is valid but there is nowhere to send it.
    console.info(`[contact] demo mode, not sent: ${enquiry.type} enquiry from ${enquiry.name}`);
    return Response.json({ ok: true, delivered: false });
  }

  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Enquiry about", enquiry.type],
  ];
  const html = `
    <h2 style="font-family:Georgia,serif">New website enquiry</h2>
    <table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td style="color:#6d675e">${k}</td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table>
    <p style="white-space:pre-wrap;border-left:3px solid #b4683a;padding-left:12px">${escapeHtml(enquiry.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Beglin Woods website <onboarding@resend.dev>",
      to: [to],
      reply_to: enquiry.email,
      subject: `${enquiry.type} enquiry from ${enquiry.name}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${enquiry.message}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "The message could not be sent right now." }, { status: 502 });
  }
  return Response.json({ ok: true, delivered: true });
}
