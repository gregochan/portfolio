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

  return (
    <section className="process" aria-label="Process">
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
          <div className="steps">
            {phases.map((p, i) => (
              <button key={p.name} aria-pressed={i === index} onClick={() => setIndex(i)}>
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
            onIndexChange={setIndex}
            background="#efefea"
            font={FONT}
            step={1}
            interval={4.2}
            seconds={still}
            ariaLabel="How I work, in four phases"
            style={{ minHeight: 420 }}
          />
          </div>
        </div>
      </div>
    </section>
  );
}
