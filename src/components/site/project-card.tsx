"use client";

import * as React from "react";
import Image from "next/image";
import type { Project } from "@/config/portfolio";

/** Tilt in 3D toward the pointer, with a glare that follows it. Mouse and pen only; off for reduced motion. */
function useTilt() {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let goal = { x: 0.5, y: 0.5, on: 0 };
    let cur = { x: 0.5, y: 0.5, on: 0 };
    const tick = () => {
      cur = {
        x: cur.x + (goal.x - cur.x) * 0.14,
        y: cur.y + (goal.y - cur.y) * 0.14,
        on: cur.on + (goal.on - cur.on) * 0.12,
      };
      // bigger cards tilt less, so a full-width image doesn't swing wildly
      const max = Math.max(3, Math.min(9, 4200 / el.offsetWidth));
      el.style.setProperty("--rx", `${((0.5 - cur.y) * 2 * max * cur.on).toFixed(3)}deg`);
      el.style.setProperty("--ry", `${((cur.x - 0.5) * 2 * max * cur.on).toFixed(3)}deg`);
      el.style.setProperty("--px", `${((0.5 - cur.x) * 2 * cur.on).toFixed(4)}`);
      el.style.setProperty("--py", `${((0.5 - cur.y) * 2 * cur.on).toFixed(4)}`);
      el.style.setProperty("--gx", `${(cur.x * 100).toFixed(2)}%`);
      el.style.setProperty("--gy", `${(cur.y * 100).toFixed(2)}%`);
      el.style.setProperty("--on", cur.on.toFixed(3));
      const settled = Math.abs(goal.x - cur.x) + Math.abs(goal.y - cur.y) + Math.abs(goal.on - cur.on) < 0.002;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (!fine.matches || reduced.matches || e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      goal = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, on: 1 };
      kick();
    };
    const leave = () => {
      goal = { x: 0.5, y: 0.5, on: 0 };
      kick();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}

export function ProjectCard({
  project,
  className = "",
  sizes = "(max-width: 767px) 100vw, 60vw",
  priority,
  style,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  const tilt = useTilt();
  return (
    <a className={`card ${className}`} href={project.href} target="_blank" rel="noopener" style={style}>
      <div className="tilt" ref={tilt}>
        <div className="media">
          {project.video ? (
            <video src={project.video} poster={project.image} autoPlay muted loop playsInline aria-label={project.summary} />
          ) : (
            <Image src={project.image} alt={project.summary} fill sizes={sizes} priority={priority} />
          )}
          <span className="glare" aria-hidden="true" />
        </div>
      </div>
      <div className="cap">
        <span>
          {project.name}, <span className="grey">{project.category}</span>
        </span>
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <div className="pills">
        {project.tags.map((t) => (
          <span className="pill" key={t}>
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}
