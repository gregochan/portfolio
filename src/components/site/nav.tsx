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
        {/* the cursor's lens: magnifies what's under it about 1.5x and splits the colour channels a little,
            more towards the rim, like a real magnifying glass (Chromium; Safari gets plain glass) */}
        <filter id="lens" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feImage href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28170%2C0%2C0%29%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%2885%2C0%2C0%29%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22url%28%23g%29%22/%3E%3C/svg%3E" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="mx" />
          <feImage href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%280%2C170%2C0%29%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%280%2C85%2C0%29%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22url%28%23g%29%22/%3E%3C/svg%3E" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="my" />
          <feComposite in="mx" in2="my" operator="arithmetic" k2="1" k3="1" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="0.95" xChannelSelector="R" yChannelSelector="G" result="dr" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="1" xChannelSelector="R" yChannelSelector="G" result="dg" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="1.06" xChannelSelector="R" yChannelSelector="G" result="db" />
          <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
          <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
          <feBlend in="r" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="b" mode="screen" />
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
