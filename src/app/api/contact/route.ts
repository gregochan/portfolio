import { NextResponse } from "next/server";

/*
 * Contact form handler. Sends the message by email through Resend (https://resend.com) when these
 * environment variables are set:
 *   RESEND_API_KEY   the API key
 *   CONTACT_TO       where messages go, e.g. hello@gregorychan.info
 *   CONTACT_FROM     a sender on a domain verified in Resend, e.g. "Website <site@gregorychan.info>"
 * Without them it answers 503, and the form shows the email address instead.
 */

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "That request didn't look right." }, { status: 400 });
  }

  // spam traps: a hidden field people leave empty, and a form filled in faster than a person could
  if (clean(body.company_url, 200) || (typeof body.elapsed === "number" && body.elapsed < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please add your name, a valid email and a few words about the project." }, { status: 422 });
  }
  const fields: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", clean(body.company, 160)],
    ["Website", clean(body.website, 300)],
    ["Needs", Array.isArray(body.needs) ? body.needs.map((n) => clean(n, 60)).filter(Boolean).join(", ") : ""],
    ["Budget", clean(body.budget, 40)],
    ["Timing", clean(body.timeline, 40)],
  ];

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "The form isn't connected to email yet." }, { status: 503 });
  }

  const text = fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${message}`;
  const html =
    `<table>${fields.filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>` +
    `<p style="white-space:pre-wrap">${esc(message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: `New enquiry from ${name}`, text, html }),
  });
  if (!res.ok) {
    return NextResponse.json({ error: "The message couldn't be sent just now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
