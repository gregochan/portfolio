"use client";

import * as React from "react";
import { site, statusLine } from "@/config/portfolio";

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function format(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: site.timeZone,
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZoneName: "short",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const hour24 = parseInt(
    new Intl.DateTimeFormat("en-US", { timeZone: site.timeZone, hour: "numeric", hourCycle: "h23" }).format(now),
    10,
  );
  return {
    line: statusLine(hour24),
    stamp: `${parts.weekday}, ${parts.month} ${ordinal(parseInt(parts.day, 10))} ${parts.year} · ${parts.hour}:${parts.minute} ${parts.dayPeriod} ${parts.timeZoneName}`,
  };
}

/** Local time in Vancouver and a line about what I'm probably doing. Rendered after mount so server and client agree. */
export function StatusBar() {
  const [now, setNow] = React.useState<Date | null>(null);
  React.useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  const f = now ? format(now) : null;
  return (
    <div className="status" role="status">
      <span className="l serif">{f?.line ?? " "}</span>
      <span className="r">{f ? <time dateTime={now!.toISOString()}>{f.stamp}</time> : " "}</span>
    </div>
  );
}
