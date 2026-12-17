"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GMark } from "./g-mark";
import { MobileCta } from "./mobile-cta";
import { Cursor } from "./cursor";
import { site } from "@/config/portfolio";
import { ScrollFx, Roll } from "./scroll-fx";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: site.resume },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = React.useState(false);
  // "closing" keeps the sheet mounted while it animates away
  const [closing, setClosing] = React.useState(false);
  const close = React.useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(false);
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 520);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  // only Chromium can run an SVG filter on the backdrop; other browsers keep the plain frost
  React.useEffect(() => {
    if ((navigator as Navigator & { userAgentData?: unknown }).userAgentData) document.documentElement.classList.add("chromium");
  }, []);

  // light / dark theme, remembered between visits
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  React.useEffect(() => {
    let t: "light" | "dark" = "light";
    try {
      t = localStorage.getItem("theme") === "dark" ? "dark" : "light";
    } catch {}
    document.documentElement.dataset.theme = t;
    setTheme(t);
  }, []);
  const toggleTheme = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {}
    setTheme(t);
  };
  const themeBtn = (cls: string) => (
    <button
      className={`theme-btn ${cls}`}
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={theme === "dark"}
    >
      <span className="sw" aria-hidden="true" />
    </button>
  );

  const current = (href: string) => (href === path ? "page" : undefined);

  return (
    <>
      <ScrollFx />
      <MobileCta />
      <Cursor />
      <svg className="glass-defs" aria-hidden="true" focusable="false">
        <filter id="glass-ca" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          {/* shift with the edge pixels repeated, so the bar's sides don't get a coloured gap */}
          <feConvolveMatrix in="r" order="7 1" kernelMatrix="1 0 0 0 0 0 0" divisor="1" edgeMode="duplicate" preserveAlpha="true" result="ro" />
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
          <feConvolveMatrix in="b" order="7 1" kernelMatrix="0 0 0 0 0 0 1" divisor="1" edgeMode="duplicate" preserveAlpha="true" result="bo" />
          <feBlend in="ro" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="bo" mode="screen" />
        </filter>
      </svg>
      <nav className="nav" aria-label="Main">
        <Link href="/" className="logo serif">
          <GMark className="g-mark" />
          {site.name}
        </Link>
        <div className="links">
          {LINKS.map((l, i) => (
            <React.Fragment key={l.label}>
              <Link
                href={l.href}
                aria-current={current(l.href)}
                className={l.href === "/contact" ? "nav-cta" : undefined}
              >
                <Roll text={l.label} />
              </Link>
              {i < LINKS.length - 2 ? <span className="sep" aria-hidden="true">,&nbsp;</span> : null}
            </React.Fragment>
          ))}
          {themeBtn("d")}
        </div>
        {themeBtn("m")}
        <button className="menu-btn" aria-expanded={open} aria-controls="menu-sheet" onClick={() => setOpen(true)}>
          Menu
        </button>
      </nav>
      {open && (
        <div className={closing ? "menu-sheet closing" : "menu-sheet"} id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="top">
            <span className="serif menu-logo" style={{ fontSize: 22 }}>
              <GMark className="g-mark" />
              {site.name}
            </span>
            <button className="menu-btn" style={{ display: "inline" }} onClick={close} autoFocus>
              Close
            </button>
          </div>
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.label} style={{ "--i": i } as React.CSSProperties}>
                <Link href={l.href} onClick={close} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="foot small">
            <a className="u" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
