"use client";

import * as React from "react";
import { disciplines, projects, type Discipline } from "@/config/portfolio";
import { ProjectCard } from "./project-card";

// staggered two-column rhythm, repeating every four cards
const RHYTHM = ["tall", "off", "", "tall"];

export function WorkGrid() {
  const [filter, setFilter] = React.useState<Discipline | "All">("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.disciplines.includes(filter));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by discipline">
        {(["All", ...disciplines] as const).map((d) => (
          <button key={d} aria-pressed={filter === d} onClick={() => setFilter(d)}>
            {d}
          </button>
        ))}
        <span className="count" aria-live="polite">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <section className="wgrid site-grid" aria-label="Projects">
        {list.map((p, i) => (
          <ProjectCard
            key={`${filter}-${p.slug}`}
            project={p}
            className={RHYTHM[i % 4]}
            sizes="(max-width: 767px) 100vw, 50vw"
            priority={i < 2}
            style={{ animationDelay: `${(i % 4) * 60}ms` }}
          />
        ))}
      </section>
    </>
  );
}
