"use client";

import * as React from "react";

const TARGETS = "a, button, summary, label, select, [role='button'], .card, .reel-card, .cl-name, [data-cursor]";
const NATIVE = "input, textarea, [contenteditable='true']";

/**
 * Desktop pointer: a small dot that tracks the mouse 1:1 and grows into a soft disc over anything
 * clickable. Mouse and trackpad only (hover + fine pointer); touch screens keep the system behaviour,
 * and text fields get the normal caret back.
 */
export function Cursor() {
  const dot = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    const el = dot.current!;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = -100;
    let y = -100;
    let raf = 0;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.classList.add("on");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      el.classList.toggle("grow", !!t?.closest(TARGETS));
      el.classList.toggle("hide", !!t?.closest(NATIVE));
    };
    const leave = () => el.classList.remove("on");
    const down = () => el.classList.add("press");
    const up = () => el.classList.remove("press");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div className="cursor" ref={dot} aria-hidden="true">
      <span />
    </div>
  );
}
