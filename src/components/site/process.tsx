"use client";

import * as React from "react";
import { WarpCarousel } from "@/components/ui/warp-carousel";
import { PROCESS_CARDS } from "./process-cards";
import { phases } from "@/config/portfolio";
import { useTilt } from "./use-tilt";

const FONT = '"Google Sans Flex", "Helvetica Neue", Arial, sans-serif';

export function Process() {
  const [index, setIndex] = React.useState(2);
  const [still, setStill] = React.useState<number | undefined>(undefined);
  React.useEffect(() => {
    // ?still renders a fixed frame, for screenshots
    if (new URLSearchParams(window.location.search).has("still")) setStill(0.2);
  }, []);
  const phase = phases[index];
  const tilt = useTilt();

  // The section pins and scrolling steps through the phases one by one
  const section = React.useRef<HTMLElement>(null);
  const [pinned, setPinned] = React.useState(false);
  const [narrow, setNarrow] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const still = new URLSearchParams(window.location.search).has("still");
    const set = () => {
      setPinned(!still);
      setNarrow(mq.matches);
    };
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  React.useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = -r.top / Math.max(1, r.height - window.innerHeight);
      const i = Math.min(phases.length - 1, Math.max(0, Math.floor(p * phases.length)));
      setIndex(i);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pinned]);

  // when pinned, a step button scrolls to that step instead of jumping
  const go = (i: number) => {
    const el = section.current;
    if (!pinned || !el) return setIndex(i);
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (span * (i + 0.5)) / phases.length, behavior: "smooth" });
  };

  return (
    <section
      className={pinned ? "process pinned" : "process"}
      aria-label="Process"
      ref={section}
      style={pinned ? ({ "--n": phases.length } as React.CSSProperties) : undefined}
    >
      <Pin on={pinned}>
      <div className="site-grid inner">
        <div className="txt">
          <div className="tags">
            <span>Process</span>
            <span>Phase {index + 1}</span>
          </div>
          <div className="fade" key={index} aria-live="polite">
            <h3>{phase.name}</h3>
            <p>{phase.body}</p>
          </div>
          {pinned && (
            <div className="pin-bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${(index + 1) / phases.length})` }} />
            </div>
          )}
          <div className="steps">
            {phases.map((p, i) => (
              <button key={p.name} aria-pressed={i === index} onClick={() => go(i)}>
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div className="stage">
          <div className="stage-tilt" ref={tilt}>
          <WarpCarousel
            cards={PROCESS_CARDS}
            index={index}
            onIndexChange={pinned ? undefined : setIndex}
            autoplay={!pinned}
            key={pinned && narrow ? "narrow" : "wide"}
            background="#0e0e0d"
            zoom={pinned && narrow ? 1.55 : 1}
            font={FONT}
            step={1}
            interval={4.2}
            seconds={still}
            ariaLabel="How I work, in four phases"
            style={{ minHeight: pinned ? 0 : 420 }}
          />
          </div>
        </div>
      </div>
      </Pin>
    </section>
  );
}

/** When pinned, wraps the panel in a zero-height sticky anchor (see .pin in site.css). */
function Pin({ on, children }: { on: boolean; children: React.ReactNode }) {
  return on ? <div className="pin">{children}</div> : <>{children}</>;
}
