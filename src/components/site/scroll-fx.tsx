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
/**
 * What reveals, and how. Each role moves differently so a page doesn't read as one effect on repeat
 * (the choreography skill's lead / support / decoration split):
 *  - title:  headings rise out of a mask
 *  - rise:   paragraphs and blocks lift a little and fade in
 *  - row:    list rows slide in from the left, one after another
 *  - fade:   small labels just fade, no movement
 *  - num:    figures rise and count up
 *  - image:  pictures open like a curtain (case studies set data-reveal="image" themselves)
 * The first role a selector matches wins.
 */
const ROLES: [string, string[]][] = [
  [
    "title",
    [
      ".wp-head h1",
      ".statement .big",
      ".services h2",
      ".process h2",
      ".sec-title",
      ".offer-top h2",
      ".faq h2",
      ".clients-head h2",
      ".about-cta-line",
      ".footer .cta",
    ],
  ],
  ["fade", [".statement .label", ".offer .label", ".story-label", ".clients-head p", ".services .intro", ".fit h3"]],
  ["row", [".svc .srow", ".fit li", ".faq-list details", ".clients li"]],
  ["num", [".num"]],
  [
    "rise",
    [
      ".wp-head .lede",
      ".offer-lede",
      ".part",
      ".fit-cta",
      ".steps-grid > *",
      ".story-text > *",
      ".about-cta > :not(.about-cta-line)",
      ".contact-side > *",
      ".cform",
      ".moretile",
    ],
  ],
];
const REVEAL = ROLES.flatMap(([, sel]) => sel).join(",");

/** Gaps between items that come in together: they shrink down the group, so it reads as a wave. */
const GAPS = [0, 90, 75, 60, 50, 42, 36, 30];
const delayAt = (j: number) => GAPS.slice(0, j + 1).reduce((t, g) => t + g, 0) + Math.max(0, j - 7) * 26;

/** Counts a figure like "1,000+" or "2017" up to its value. */
function countUp(el: HTMLElement) {
  const v = el.querySelector<HTMLElement>(".num-v");
  const m = v?.textContent?.match(/^(\D*)([\d,]+)(.*)$/);
  if (!v || !m) return;
  const final = v.textContent!;
  const target = parseInt(m[2].replace(/,/g, ""), 10);
  const year = target >= 1900 && target <= 2100;
  const from = year ? target - 12 : 0;
  const fmt = (n: number) => m[1] + (m[2].includes(",") ? n.toLocaleString("en-US") : String(n)) + m[3];
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 1100);
    const e = 1 - Math.pow(1 - k, 3);
    v.textContent = k < 1 ? fmt(Math.round(from + (target - from) * e)) : final;
    if (k < 1) requestAnimationFrame(step);
  };
  v.setAttribute("aria-label", final);
  requestAnimationFrame(step);
}

const SCRUB = ".card";

export function ScrollFx() {
  const path = usePathname();

  React.useEffect(() => {
    const root = document.documentElement;
    const still = new URLSearchParams(location.search).has("still");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    root.classList.add("fx");

    // document order, so a reveal can always bring in what sits above it first
    const reveal = Array.from(document.querySelectorAll<HTMLElement>(`${REVEAL},[data-reveal]`));
    for (const el of reveal) {
      if (el.getAttribute("data-reveal")) continue;
      const role = ROLES.find(([, sel]) => sel.some((q) => el.matches(q)))?.[0] ?? "rise";
      el.setAttribute("data-reveal", role);
    }
    document.querySelectorAll<HTMLElement>(SCRUB).forEach((el) => {
      if (!el.hasAttribute("data-scrub")) el.setAttribute("data-scrub", "enter");
    });

    if (still) {
      reveal.forEach((el) => el.classList.add("in"));
      document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => el.style.setProperty("--p", "1"));
      return;
    }

    const index = new Map(reveal.map((el, i) => [el, i]));
    const shown = new Set<HTMLElement>();
    const show = (el: HTMLElement, delay: number) => {
      shown.add(el);
      io.unobserve(el);
      el.style.setProperty("--d", `${delay}ms`);
      el.classList.add("in");
      if (el.dataset.reveal === "num") window.setTimeout(() => countUp(el), delay);
    };
    // Reveal everything up to the furthest element that just came in, in reading order:
    // nothing appears before the content above it.
    const bring = (upTo: number) => {
      let j = 0;
      for (let i = 0; i <= upTo; i++) {
        const el = reveal[i];
        if (!shown.has(el)) show(el, delayAt(j++));
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        let far = -1;
        for (const e of entries) if (e.isIntersecting) far = Math.max(far, index.get(e.target as HTMLElement) ?? -1);
        if (far >= 0) bring(far);
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    // anything already on screen when the page arrives just shows: hiding it and fading it back in
    // read as a glitch on every page change. Only what's further down comes in as it scrolls up.
    reveal.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.style.transition = "none";
        el.classList.add("in");
        shown.add(el);
      } else io.observe(el);
    });

    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // at the very bottom, nothing below can reach the trigger line: show what's on screen
      if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) {
        let far = -1;
        reveal.forEach((el, i) => {
          if (!shown.has(el) && el.getBoundingClientRect().top < vh) far = i;
        });
        if (far >= 0) bring(far);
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
