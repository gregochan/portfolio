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
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, [path]);
  return null;
}
