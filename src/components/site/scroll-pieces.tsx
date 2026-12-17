"use client";

import * as React from "react";

/** A thick white ribbon that draws itself as its section scrolls past. Parent sets --p. */
export function Ribbon() {
  return (
    <svg className="ribbon" viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength={1}
        d="M -60 470 C 160 480 250 170 470 150 C 720 128 700 470 500 450 C 310 430 420 120 780 150 C 1090 176 1120 560 1500 400"
      />
    </svg>
  );
}

export type ReelItem = {
  left: string;
  right: string;
  line: string;
  project: string;
  href: string;
  image: string;
  video?: string;
};

/**
 * A pinned story in three beats. Each beat swaps the word pair, the picture and a one-line
 * message; on the last beat the card grows to full width and pushes the words off screen.
 */
export function Reel({ title, items }: { title: string; items: ReelItem[] }) {
  const ref = React.useRef<HTMLElement>(null);
  const [i, setI] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current!;
    const still = new URLSearchParams(location.search).has("still");
    if (still) {
      setI(items.length - 1);
      el.style.setProperty("--g", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      // beats share the first 75%; the last stretch is the grow
      const beat = Math.min(items.length - 1, Math.floor((p / 0.75) * items.length));
      setI(beat);
      const g = Math.min(1, Math.max(0, (p - 0.75) / 0.2));
      el.style.setProperty("--g", (g * g * (3 - 2 * g)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length]);

  // Safari can judge the moved panel off screen and pause its muted videos: keep the current one playing
  React.useEffect(() => {
    const v = ref.current?.querySelectorAll<HTMLVideoElement>(".reel-card video");
    v?.forEach((el) => {
      if (el.classList.contains("on") && el.paused) el.play().catch(() => {});
    });
  }, [i]);

  const item = items[i];
  return (
    <section className="reel" ref={ref} aria-label={title} style={{ "--n": items.length } as React.CSSProperties}>
      <div className="reel-stick">
        <div className="reel-top small">
          <span>{title}</span>
          <span className="reel-count">
            {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <a className="reel-card" href={item.href} aria-label={`${item.project}, see the project`}>
          {items.map((it, k) =>
            it.video ? (
              <video
                key={k}
                className={k === i ? "on" : undefined}
                src={it.video}
                poster={it.image}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={k} className={k === i ? "on" : undefined} src={it.image} alt="" loading="lazy" />
            ),
          )}
        </a>

        <div className="reel-words serif" aria-hidden="true">
          <span className="w l" key={"l" + i}>
            {item.left}
          </span>
          <span className="w r" key={"r" + i}>
            {item.right}
          </span>
        </div>

        <div className="reel-cap" key={"c" + i}>
          <p className="reel-line">
            <span className="sr-only">
              {item.left} {item.right}:{" "}
            </span>
            {item.line}
          </p>
          <a className="u small" href={item.href}>
            {item.project} →
          </a>
        </div>
      </div>
    </section>
  );
}
