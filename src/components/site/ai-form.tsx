"use client";

import * as React from "react";
import { site } from "@/config/portfolio";
import type { AiCopy } from "@/config/ai";

/** The workshop questions and the enquiry form. Choosing a question starts the message with it. */
export function AiContact({ c }: { c: AiCopy }) {
  const f = c.form;
  const [state, setState] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = React.useState("");
  const box = React.useRef<HTMLTextAreaElement>(null);
  const started = React.useRef(0);

  React.useEffect(() => {
    started.current = Date.now();
  }, []);

  // "Ask about this" under each offer picks that offer in the form
  const [interest, setInterest] = React.useState(f.options[2].value);
  React.useEffect(() => {
    const pick = (e: MouseEvent) => {
      const v = (e.target as Element).closest<HTMLElement>("[data-interest]")?.dataset.interest;
      if (v) {
        setInterest(v);
        setState((s) => (s === "sent" ? "idle" : s));
      }
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  const answer = (q: string) => {
    setState((s) => (s === "sent" ? "idle" : s));
    // swap the question if they pick another before writing; otherwise add it below what's there
    setMessage((m) => {
      const kept = c.ask.questions.includes(m.trim()) ? "" : m.trimEnd();
      return `${kept ? `${kept}\n\n` : ""}${q}\n`;
    });
    requestAnimationFrame(() => {
      const el = box.current;
      if (!el) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("contact")?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
      el.focus({ preventScroll: true });
      el.setSelectionRange(el.value.length, el.value.length);
    });
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, needs: [data.interest], elapsed: Date.now() - started.current }),
      });
      if (!res.ok) throw new Error();
      setMessage("");
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <section className="consult-ask" aria-labelledby="ask-t">
        <div className="consult-in">
          <h2 id="ask-t">{c.ask.title}</h2>
          <div>
            <ul>
              {c.ask.questions.map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => answer(q)}>
                    {q}
                  </button>
                </li>
              ))}
            </ul>
            <p>{c.ask.hint}</p>
          </div>
        </div>
      </section>

      <section className="consult-contact consult-in" id="contact" aria-labelledby="contact-t">
        <div>
          <h2 id="contact-t">{f.title}</h2>
          <p>{f.lede}</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        {state === "sent" ? (
          <div className="consult-done" role="status">
            <h3>{f.done}</h3>
            <p>{f.doneBody}</p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label className="wide">
              <span>{f.message}</span>
              <textarea ref={box} name="message" required rows={6} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
            <label>
              <span>{f.name}</span>
              <input name="name" required autoComplete="name" maxLength={120} />
            </label>
            <label>
              <span>{f.email}</span>
              <input name="email" type="email" required autoComplete="email" maxLength={200} />
            </label>
            <label>
              <span>{f.company}</span>
              <input name="company" autoComplete="organization" maxLength={160} />
            </label>
            <label>
              <span>{f.interest}</span>
              <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            {/* left empty by people; bots tend to fill it */}
            <label className="consult-hp" aria-hidden="true">
              Leave this empty
              <input name="company_url" tabIndex={-1} autoComplete="off" />
            </label>
            {state === "error" && (
              <p className="wide consult-err" role="alert">
                {f.failed} <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            )}
            <div className="wide consult-send">
              <button type="submit" className="consult-btn" disabled={state === "sending"}>
                {state === "sending" ? f.sending : f.send}
              </button>
              <small>{f.privacy}</small>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
