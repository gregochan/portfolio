"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/config/portfolio";
import { useTilt } from "./use-tilt";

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
    <Link className={`card ${className}`} href={project.href} style={style}>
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
          →
        </span>
      </div>
      <div className="pills">
        {project.tags.map((t) => (
          <span className="pill" key={t}>
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}
