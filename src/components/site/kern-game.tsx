"use client";

import * as React from "react";

/*
 * The 404 numbers arrive badly kerned. Drag each one back onto its spot; it snaps when close.
 * Offsets are in em, so the puzzle scales with the type. Keyboard and touch users can use
 * "Fix it for me".
 */

type Off = { x: number; y: number; r: number };
const CHARS = ["4", "0", "4"];
const START: Off[] = [
  { x: -0.22, y: 0.2, r: -11 },
  { x: 0.16, y: -0.24, r: 9 },
  { x: 0.3, y: 0.14, r: -5 },
];
const SNAP = 0.09; // em

const placed = (o: Off) => o.x === 0 && o.y === 0 && o.r === 0;
const shuffle = (): Off[] =>
  CHARS.map(() => {
    const s = () => (Math.random() < 0.5 ? -1 : 1);
    return { x: s() * (0.14 + Math.random() * 0.2), y: s() * (0.12 + Math.random() * 0.16), r: s() * (4 + Math.random() * 10) };
  });

export function KernGame() {
  const [offs, setOffs] = React.useState<Off[]>(START);
  const [drag, setDrag] = React.useState<number | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);
  const grab = React.useRef({ px: 0, py: 0, ox: 0, oy: 0, em: 1 });

  const done = offs.every(placed);

  const down = (i: number) => (e: React.PointerEvent<HTMLSpanElement>) => {
    if (placed(offs[i])) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const em = parseFloat(getComputedStyle(ref.current!).fontSize) || 200;
    grab.current = { px: e.clientX, py: e.clientY, ox: offs[i].x, oy: offs[i].y, em };
    setDrag(i);
  };
  const move = (i: number) => (e: React.PointerEvent<HTMLSpanElement>) => {
    if (drag !== i) return;
    const g = grab.current;
    const x = g.ox + (e.clientX - g.px) / g.em;
    const y = g.oy + (e.clientY - g.py) / g.em;
    setOffs((cur) => cur.map((o, k) => (k === i ? { ...o, x, y } : o)));
  };
  const up = (i: number) => () => {
    if (drag !== i) return;
    setDrag(null);
    setOffs((cur) =>
      cur.map((o, k) => (k === i && Math.hypot(o.x, o.y) < SNAP ? { x: 0, y: 0, r: 0 } : o)),
    );
  };

  const fix = () => setOffs(CHARS.map(() => ({ x: 0, y: 0, r: 0 })));
  const mess = () => setOffs(shuffle());
  const left = offs.filter((o) => !placed(o)).length;

  return (
    <div className={`nf-game${done ? " done" : ""}`}>
      <span className="mono nf-kicker">Error 404 · Page not found</span>
      <div className="nf-num" ref={ref} aria-hidden="true">
        {CHARS.map((c, i) => (
          <span key={i} className="nf-slot">
            <span className="nf-ghost">{c}</span>
            <span
              className={`nf-ch${placed(offs[i]) ? " in" : ""}${drag === i ? " drag" : ""}`}
              style={{ transform: `translate(${offs[i].x}em, ${offs[i].y}em) rotate(${offs[i].r}deg)`, transitionDelay: `${i * 70}ms` }}
              onPointerDown={down(i)}
              onPointerMove={move(i)}
              onPointerUp={up(i)}
              onPointerCancel={up(i)}
              data-cursor
            >
              {c}
            </span>
          </span>
        ))}
      </div>
      <div className="nf-copy" aria-live="polite">
        {done ? (
          <>
            <h1 id="nf-title">Perfectly kerned.</h1>
            <p>You've got the eye. The page you wanted still isn't here, though — try one of these.</p>
            <button type="button" className="nf-btn" onClick={mess}>
              Mess it up again
            </button>
          </>
        ) : (
          <>
            <h1 id="nf-title">This page is off the grid.</h1>
            <p>
              Someone bumped the kerning on the way out. Drag the numbers back into place
              {left < 3 ? ` — ${left} to go.` : "."}
            </p>
            <button type="button" className="nf-btn" onClick={fix}>
              Fix it for me
            </button>
          </>
        )}
      </div>
    </div>
  );
}
