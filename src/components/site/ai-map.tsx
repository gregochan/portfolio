"use client";

import * as React from "react";
import type { AiCopy } from "@/config/ai";

/*
 * The process map: one order moving between teams, drawn as swimlanes. Switching to "After" moves
 * each step to whoever should handle it. Wide screens read left to right; phones read top to bottom.
 * It plays once by itself when it comes into view, unless the visitor has already used the switch.
 */

const DURATION = 1300;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function AiMap({ m }: { m: AiCopy["map"] }) {
  const [after, setAfter] = React.useState(false);
  const [t, setT] = React.useState(0); // 0 = today, 1 = after
  const now = React.useRef(0);
  const touched = React.useRef(false);
  const root = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const from = now.current;
    const to = after ? 1 : 0;
    if (from === to) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const tick = (ts: number) => {
      const k = still ? 1 : clamp((ts - start) / DURATION);
      now.current = from + (to - from) * k;
      setT(now.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [after]);

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => !touched.current && setAfter(true), 2600);
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const pick = (v: boolean) => {
    touched.current = true;
    setAfter(v);
  };

  // steps leave one after another
  const at = (i: number) => ease(clamp(t * 1.6 - (i / m.steps.length) * 0.6));
  const lane = (i: number) => m.steps[i].from + (m.steps[i].to - m.steps[i].from) * at(i);
  const colour = (i: number) => (m.steps[i].kind === "person" ? 0 : at(i));

  // wide: columns are steps, rows are lanes
  const W = { left: 128, col: 139, top: 62, row: 88 };
  const wx = (i: number) => W.left + W.col * (i + 0.5);
  const wy = (l: number) => W.top + W.row * l;
  const wide = m.steps.map((_, i) => (i ? `H${(wx(i - 1) + wx(i)) / 2}V${wy(lane(i))}H${wx(i)}` : `M${wx(0)} ${wy(lane(0))}`)).join("");

  // tall: rows are steps, columns are lanes
  const T = { left: 186, col: 37, top: 104, row: 50 };
  const tx = (l: number) => T.left + T.col * l;
  const ty = (i: number) => T.top + T.row * i;
  const tall = m.steps.map((_, i) => (i ? `V${(ty(i - 1) + ty(i)) / 2}H${tx(lane(i))}V${ty(i)}` : `M${tx(lane(0))} ${ty(0)}`)).join("");

  const soft = m.lanes.length - 1;
  const dot = (i: number, x: number, y: number, r: number) => {
    const k = colour(i);
    const kind = m.steps[i].kind;
    return (
      <g key={i}>
        {kind === "ai" && <circle cx={x} cy={y} r={r * (1 + 1.1 * k)} className="map-hl" opacity={k} />}
        <circle cx={x} cy={y} r={r} className="map-dot" />
        {kind === "auto" && <circle cx={x} cy={y} r={r - 2.5} className="map-hole" opacity={k} />}
      </g>
    );
  };
  const summary = after ? m.afterText : m.todayText;

  return (
    <figure className="map" ref={root}>
      <div className="map-top">
        <p className="map-title">
          {m.title} <span>{m.note}</span>
        </p>
        <div className="map-switch" role="group" aria-label={m.title}>
          <button type="button" aria-pressed={!after} onClick={() => pick(false)}>
            {m.today}
          </button>
          <button type="button" aria-pressed={after} onClick={() => pick(true)}>
            {m.after}
          </button>
        </div>
      </div>

      <svg className="map-wide" viewBox="0 0 1240 440" role="img" aria-label={`${m.title}. ${summary}`}>
        {m.lanes.map((l, i) => (
          <g key={l}>
            <line x1="0" x2="1240" y1={wy(i) + 26} y2={wy(i) + 26} className="map-rule" />
            <text x="0" y={wy(i) + 5} className={i === soft ? "map-lane soft" : "map-lane"}>
              {l}
            </text>
          </g>
        ))}
        <path d={wide} className="map-path" />
        {m.steps.map((s, i) => (
          <g key={s.label}>
            {dot(i, wx(i), wy(lane(i)), 7)}
            <text textAnchor="middle" className="map-label">
              {s.label.split("|").map((line, n) => (
                <tspan key={n} x={wx(i)} y={wy(lane(i)) - 38 + n * 17}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        ))}
      </svg>

      <svg className="map-tall" viewBox="0 0 350 482" role="img" aria-label={`${m.title}. ${summary}`}>
        {m.lanes.map((l, i) => (
          <g key={l}>
            <line x1={tx(i)} x2={tx(i)} y1="78" y2="478" className="map-rule" />
            <text transform={`translate(${tx(i) + 4} 70) rotate(-90)`} className={i === soft ? "map-lane soft" : "map-lane"}>
              {l}
            </text>
          </g>
        ))}
        <path d={tall} className="map-path" />
        {m.steps.map((s, i) => (
          <g key={s.label}>
            {dot(i, tx(lane(i)), ty(i), 6)}
            <text x="0" y={ty(i) + 5} className="map-label">
              {s.label.replace("|", /[a-z]/i.test(s.label) ? " " : "")}
            </text>
          </g>
        ))}
      </svg>

      <figcaption>
        <p aria-live="polite">{summary}</p>
        <ul className={after ? "on" : ""} aria-hidden={!after}>
          <li className="k-ai">{m.legend.ai}</li>
          <li className="k-auto">{m.legend.auto}</li>
          <li className="k-person">{m.legend.person}</li>
        </ul>
      </figcaption>
    </figure>
  );
}
