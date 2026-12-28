import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

/*
 * Contact form handler, all on Cloudflare:
 *   1. every enquiry is saved to D1 (binding DB, database "gregory_portfolio")
 *   2. then emailed through Email Routing (binding NOTIFY)
 * Saving comes first, so an enquiry is never lost if the email fails.
 *
 * Variables (set in the Cloudflare dashboard, Worker → Settings → Variables):
 *   CONTACT_TO    where the email goes; must be a verified destination in Email Routing
 *   CONTACT_FROM  the sender, an address on the subdomain with Email Routing turned on (default website@mail.gregorychan.info).
 *                Email Routing is on mail.gregorychan.info, not the main domain, so the hello@ mailbox
 *                (another provider) keeps its own mail records.
 */

type Env = {
  DB?: D1Database;
  NOTIFY?: SendEmail;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
};

const SCHEMA = `CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, website TEXT, needs TEXT,
  budget TEXT, timeline TEXT, message TEXT NOT NULL, country TEXT,
  emailed INTEGER NOT NULL DEFAULT 0
)`;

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

  const e = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    website: clean(body.website, 300),
    needs: Array.isArray(body.needs) ? body.needs.map((n) => clean(n, 60)).filter(Boolean).join(", ") : "",
    budget: clean(body.budget, 40),
    timeline: clean(body.timeline, 40),
    message: clean(body.message, 5000),
  };
  if (!e.name || !e.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) {
    return NextResponse.json({ error: "Please add your name, a valid email and a few words about the project." }, { status: 422 });
  }

  let env: Env;
  try {
    env = getCloudflareContext().env as Env;
  } catch {
    env = {};
  }
  if (!env.DB) {
    return NextResponse.json({ error: "The form isn't connected yet." }, { status: 503 });
  }

  // 1. save
  const country = req.headers.get("cf-ipcountry") ?? "";
  let id: number | undefined;
  try {
    await env.DB.prepare(SCHEMA).run();
    const row = await env.DB.prepare(
      `INSERT INTO enquiries (name, email, company, website, needs, budget, timeline, message, country)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
    )
      .bind(e.name, e.email, e.company, e.website, e.needs, e.budget, e.timeline, e.message, country)
      .first<{ id: number }>();
    id = row?.id;
  } catch (err) {
    console.error("contact: save failed", err);
    return NextResponse.json({ error: "The message couldn't be sent just now." }, { status: 502 });
  }

  // 2. notify; the enquiry is already saved, so a failed email doesn't fail the form
  const to = env.CONTACT_TO;
  if (env.NOTIFY && to) {
    const fields: [string, string][] = [
      ["Name", e.name],
      ["Email", e.email],
      ["Company", e.company],
      ["Website", e.website],
      ["Needs", e.needs],
      ["Budget", e.budget],
      ["Timing", e.timeline],
      ["From", country],
    ];
    const shown = fields.filter(([, v]) => v);
    try {
      await env.NOTIFY.send({
        from: { name: "gregorychan.info", email: env.CONTACT_FROM || "website@mail.gregorychan.info" },
        to,
        replyTo: { name: e.name, email: e.email },
        subject: `New enquiry from ${e.name}${e.company ? ` (${e.company})` : ""}`,
        text: shown.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${e.message}\n\n— Enquiry #${id ?? "?"}`,
        html:
          `<table cellpadding="4">${shown.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>` +
          `<p style="white-space:pre-wrap">${esc(e.message)}</p><p style="color:#888">Enquiry #${id ?? "?"}</p>`,
      });
      if (id) await env.DB.prepare("UPDATE enquiries SET emailed = 1 WHERE id = ?").bind(id).run();
    } catch (err) {
      console.error("contact: email failed, enquiry saved as #" + id, err);
    }
  } else {
    console.warn("contact: NOTIFY or CONTACT_TO missing, enquiry saved as #" + id);
  }

  return NextResponse.json({ ok: true });
}
