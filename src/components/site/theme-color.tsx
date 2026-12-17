"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Keeps the browser's theme colour (Safari's top and bottom bars, Android's status bar) in step
 * with the page background: light or dark site theme, and the dark résumé and admin pages.
 */
export function ThemeColor() {
  const path = usePathname();
  React.useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "theme-color";
        document.head.appendChild(meta);
      }
      meta.content = getComputedStyle(root).backgroundColor;
    };
    // While the footer is on screen, the page behind it (what shows under Safari's bottom bar past the
    // end of the page) turns the footer's green instead of off-white.
    let raf = 0;
    const atFoot = () => {
      raf = 0;
      const f = document.querySelector(".footer");
      const on = !!f && f.getBoundingClientRect().top < window.innerHeight;
      if (on !== root.classList.contains("at-foot")) {
        root.classList.toggle("at-foot", on);
        sync();
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(atFoot);
    };
    atFoot();
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.classList.remove("at-foot");
    };
  }, [path]);
  return null;
}
