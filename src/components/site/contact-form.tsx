"use client";

import * as React from "react";
import { contactBudgets, contactNeeds, contactTimelines, site } from "@/config/portfolio";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [needs, setNeeds] = React.useState<string[]>([]);
  const [state, setState] = React.useState<State>("idle");
  const [error, setError] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const started = React.useRef(Date.now());

  // ?need=Website preselects a chip, e.g. from the Services page
  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("need");
    if (q && contactNeeds.includes(q)) setNeeds([q]);
    started.current = Date.now();
  }, []);

  const toggle = (n: string) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, needs, elapsed: Date.now() - started.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "The message couldn't be sent.");
      setState("sent");
      form.reset();
      setNeeds([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The message couldn't be sent.");
      setState("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* the address is shown as text anyway */
    }
  };

  if (state === "sent") {
    return (
      <div className="form-done" role="status">
        <h2 className="serif">Thanks — message received.</h2>
        <p>I'll reply within two working days, usually sooner. Talk soon.</p>
        <button type="button" className="btn-line" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="cform" onSubmit={submit} noValidate={false}>
      <div className="f2">
        <label className="field">
          <span>Name *</span>
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label className="field">
          <span>Email *</span>
          <input name="email" type="email" required autoComplete="email" maxLength={200} />
        </label>
      </div>
      <div className="f2">
        <label className="field">
          <span>Company</span>
          <input name="company" autoComplete="organization" maxLength={160} />
        </label>
        <label className="field">
          <span>Current website</span>
          <input name="website" type="url" inputMode="url" placeholder="https://" maxLength={300} />
        </label>
      </div>

      <fieldset className="field">
        <legend>What do you need?</legend>
        <div className="chips">
          {contactNeeds.map((n) => (
            <button type="button" key={n} aria-pressed={needs.includes(n)} onClick={() => toggle(n)}>
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="f2">
        <label className="field">
          <span>Budget</span>
          <select name="budget" defaultValue="">
            <option value="">Choose one</option>
            {contactBudgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Timing</span>
          <select name="timeline" defaultValue="">
            <option value="">Choose one</option>
            {contactTimelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Tell me about the project *</span>
        <textarea name="message" required rows={6} maxLength={5000} placeholder="What does the business do, and what isn't working yet?" />
      </label>

      {/* left empty by people; bots tend to fill it */}
      <label className="hp" aria-hidden="true">
        Leave this empty
        <input name="company_url" tabIndex={-1} autoComplete="off" />
      </label>

      {state === "error" && (
        <div className="form-error" role="alert">
          <p>{error}</p>
          <p>
            You can email me directly at <strong>{site.email}</strong>{" "}
            <button type="button" className="btn-line small-btn" onClick={copyEmail}>
              {copied ? "Copied" : "Copy address"}
            </button>
          </p>
        </div>
      )}

      <div className="form-foot">
        <button type="submit" className="btn-acid" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"} <span aria-hidden="true">→</span>
        </button>
        <span className="small grey">Your details are only used to reply to you.</span>
      </div>
    </form>
  );
}
