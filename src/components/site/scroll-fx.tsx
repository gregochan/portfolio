"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll animations for every page, mounted once from the nav.
 *  - Elements matching REVEAL (or with data-reveal) slide up as they enter.
 *  - Elements with data-scrub get a --p progress variable (0 → 1) tied to scroll:
 *      "enter": 0 when the top is 15% up the screen, 1 at 70% up it
 *      "through": 0 entering, 1 leaving
 *      "pin": progress through a tall section with a sticky child
 */
const REVEAL = [
  ".statement .big",
  ".statement .label",
  ".wp-head h1",
  ".wp-head .lede",
  ".services h2",
  ".services .intro",
  ".svc .srow",
  ".process h2",
  ".sec-title",
  ".offer > *",
  ".part",
  ".fit li",
  ".steps-grid > *",
  ".faq h2",
  ".faq-list details",
  ".story-label",
  ".story-text > *",
  ".clients-head > *",
  ".clients li",
  ".num",
  ".about-cta > *",
  ".contact-side > *",
  ".cform",
  ".moretile",
  ".footer .cta",
].join(",");

const SCRUB = ".card";

export function ScrollFx() {
  const path = usePathname();

  React.useEffect(() => {
    const root = document.documentElement;
    const still = new URLSearchParams(location.search).has("still");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    root.classList.add("fx");

    const reveal = Array.from(document.querySelectorAll<HTMLElement>(`${REVEAL},[data-reveal]`));
    // stagger siblings that enter together
    const seen = new Map<Element, number>();
    for (const el of reveal) {
      if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "");
      const parent = el.parentElement!;
      const i = seen.get(parent) ?? 0;
      seen.set(parent, i + 1);
      el.style.setProperty("--i", String(Math.min(i, 6)));
    }
    document.querySelectorAll<HTMLElement>(SCRUB).forEach((el) => {
      if (!el.hasAttribute("data-scrub")) el.setAttribute("data-scrub", "enter");
    });

    if (still) {
      reveal.forEach((el) => el.classList.add("in"));
      document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => el.style.setProperty("--p", "1"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -22% 0px", threshold: 0 },
    );
    // anything already on screen comes in a beat after the page loads; the rest as it scrolls up
    const first: HTMLElement[] = [];
    reveal.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) first.push(el);
      else io.observe(el);
    });
    const t0 = window.setTimeout(() => first.forEach((el) => el.classList.add("in")), 900);

    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // at the very bottom, nothing below can reach the trigger line: show what's on screen
      if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) {
        for (const el of reveal) {
          if (!el.classList.contains("in") && el.getBoundingClientRect().top < vh) {
            el.classList.add("in");
            io.unobserve(el);
          }
        }
      }
      for (const el of scrubs) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const mode = el.dataset.scrub;
        let p: number;
        if (mode === "through") p = (vh - r.top) / (vh + r.height);
        else if (mode === "pin") p = -r.top / Math.max(1, r.height - vh);
        else p = (vh * 0.85 - r.top) / (vh * 0.55);
        p = Math.min(1, Math.max(0, p));
        el.style.setProperty("--p", p.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.clearTimeout(t0);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  return null;
}

/** Splits a short label into letters that roll up on hover. */
export function Roll({ text }: { text: string }) {
  const letters = (key: string) =>
    Array.from(text).map((ch, i) => (
      <span className="l" key={key + i} style={{ "--i": i } as React.CSSProperties}>
        {ch === " " ? " " : ch}
      </span>
    ));
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        <span className="roll-a">{letters("a")}</span>
        <span className="roll-b">{letters("b")}</span>
      </span>
    </>
  );
}
