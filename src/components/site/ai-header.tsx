"use client";

import * as React from "react";
import Link from "next/link";
import { GMark } from "@/components/site/g-mark";
import { site } from "@/config/portfolio";
import type { AiCopy } from "@/config/ai";

/** Header that stays in view: a link to each section, the one being read underlined, and the call to action. */
export function AiHeader({ c }: { c: AiCopy }) {
  const [open, setOpen] = React.useState(false);
  const [here, setHere] = React.useState("");
  const other = c.lang === "zh" ? "en" : "zh-Hant";

  React.useEffect(() => {
    // the section crossing a line 40% down the window is the one being read
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        setHere([...seen].find(([, on]) => on)?.[0] ?? "");
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    c.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [c.sections]);

  React.useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`adv-bar${open ? " open" : ""}`}>
      <div className="adv-in">
        <a href="#top" className="adv-name" onClick={() => setOpen(false)}>
          <GMark /> {site.name}
        </a>
        <nav id="adv-nav">
          {c.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={here === s.id ? "location" : undefined} onClick={() => setOpen(false)}>
              {s.label}
            </a>
          ))}
        </nav>
        <Link href={c.other.href} hrefLang={other} lang={other} className="adv-lang">
          {c.other.label}
        </Link>
        <a href="#contact" className="adv-btn" onClick={() => setOpen(false)}>
          {c.ctaShort}
        </a>
        <button type="button" className="adv-menu" aria-expanded={open} aria-controls="adv-nav" onClick={() => setOpen(!open)}>
          {open ? c.close : c.menu}
        </button>
      </div>
    </header>
  );
}
