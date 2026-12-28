"use client";

import * as React from "react";
import { contactBudgets, contactNeeds, contactTimelines, site } from "@/config/portfolio";

type State = "idle" | "sending" | "sent" | "error";

/* Labels shown on the Chinese pages. Values sent to the server stay in English, so every
   enquiry email reads the same. */
const ZH: Record<string, string> = {
  Name: "姓名",
  Email: "電郵",
  Company: "公司",
  "Current website": "現有網站",
  "What do you need?": "你需要甚麼？",
  Budget: "預算",
  Timing: "時間",
  "Choose one": "請選擇",
  "Tell me about the project *": "請介紹你的業務及需要 *",
  "What does the business do, and what isn't working yet?": "你的業務是做甚麼的？哪些地方仍未順暢？",
  "Send message": "發送",
  "Sending…": "發送中…",
  "Your details are only used to reply to you.": "你的資料只會用作回覆你。",
  "Thanks — message received.": "謝謝，已收到你的訊息。",
  "I'll reply within two working days, usually sooner. Talk soon.": "我會在兩個工作天內回覆，通常更快。",
  "Send another": "再發一則",
  "You can email me directly at": "你也可以直接電郵至",
  "Copy address": "複製地址",
  Copied: "已複製",
  "AI for business": "企業 AI 應用",
  "Brand identity": "品牌形象",
  Website: "網站",
  "SEO / GEO": "SEO / GEO",
  "Custom app or system": "定製應用或系統",
  "Campaign & graphic design": "宣傳及平面設計",
  "Environmental graphics": "環境圖像",
  "Not sure yet": "未確定",
  "Under $5k": "$5k 以下",
  "As soon as possible": "越快越好",
  "In 1 – 3 months": "1 – 3 個月內",
  "In 3 – 6 months": "3 – 6 個月內",
  "Just exploring": "了解一下",
};

export function ContactForm({ lang = "en", defaultNeeds = [] }: { lang?: "en" | "zh"; defaultNeeds?: string[] } = {}) {
  const t = (s: string) => (lang === "zh" ? (ZH[s] ?? s) : s);
  const [needs, setNeeds] = React.useState<string[]>(defaultNeeds);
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
      setNeeds(defaultNeeds);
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
        <h2 className="serif">{t("Thanks — message received.")}</h2>
        <p>{t("I'll reply within two working days, usually sooner. Talk soon.")}</p>
        <button type="button" className="btn-line" onClick={() => setState("idle")}>
          {t("Send another")}
        </button>
      </div>
    );
  }

  return (
    <form className="cform" onSubmit={submit} noValidate={false}>
      <div className="f2">
        <label className="field">
          <span>{t("Name")} *</span>
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label className="field">
          <span>{t("Email")} *</span>
          <input name="email" type="email" required autoComplete="email" maxLength={200} />
        </label>
      </div>
      <div className="f2">
        <label className="field">
          <span>{t("Company")}</span>
          <input name="company" autoComplete="organization" maxLength={160} />
        </label>
        <label className="field">
          <span>{t("Current website")}</span>
          <input name="website" type="url" inputMode="url" placeholder="https://" maxLength={300} />
        </label>
      </div>

      <fieldset className="field">
        <legend>{t("What do you need?")}</legend>
        <div className="chips">
          {contactNeeds.map((n) => (
            <button type="button" key={n} aria-pressed={needs.includes(n)} onClick={() => toggle(n)}>
              {t(n)}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="f2">
        <label className="field">
          <span>{t("Budget")}</span>
          <select name="budget" defaultValue="">
            <option value="">{t("Choose one")}</option>
            {contactBudgets.map((b) => (
              <option key={b} value={b}>
                {t(b)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t("Timing")}</span>
          <select name="timeline" defaultValue="">
            <option value="">{t("Choose one")}</option>
            {contactTimelines.map((x) => (
              <option key={x} value={x}>
                {t(x)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>{t("Tell me about the project *")}</span>
        <textarea name="message" required rows={6} maxLength={5000} placeholder={t("What does the business do, and what isn't working yet?")} />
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
            {t("You can email me directly at")} <strong>{site.email}</strong>{" "}
            <button type="button" className="btn-line small-btn" onClick={copyEmail}>
              {copied ? t("Copied") : t("Copy address")}
            </button>
          </p>
        </div>
      )}

      <div className="form-foot">
        <button type="submit" className="btn-acid" disabled={state === "sending"}>
          {state === "sending" ? t("Sending…") : t("Send message")} <span aria-hidden="true">→</span>
        </button>
        <span className="small grey">{t("Your details are only used to reply to you.")}</span>
      </div>
    </form>
  );
}
