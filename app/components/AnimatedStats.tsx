"use client";

import { useEffect, useState } from "react";

const stats = [
  { target: 25, suffix: "+", label: "Jahre Erfahrung" },
  { target: 5000, suffix: "+", label: "umgebaute Fahrzeuge" },
  { target: 100, suffix: "%", label: "individuelle Planung" },
];

export default function AnimatedStats() {
  const [values, setValues] = useState(stats.map(() => 0));

  useEffect(() => {
    let frame = 0;
    let restartTimer: ReturnType<typeof setTimeout>;
    let stopped = false;

    const run = () => {
      const startedAt = performance.now();
      const duration = 1800;

      const tick = (now: number) => {
        if (stopped) return;
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValues(stats.map((stat) => Math.round(stat.target * eased)));

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          restartTimer = setTimeout(() => {
            setValues(stats.map(() => 0));
            restartTimer = setTimeout(run, 350);
          }, 2600);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      frame = requestAnimationFrame(() => {
        setValues(stats.map((stat) => stat.target));
      });
    } else {
      run();
    }

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      clearTimeout(restartTimer);
    };
  }, []);

  return (
    <section className="hero-stats" aria-label="KoTec in Zahlen">
      {stats.map((stat, index) => (
        <div key={stat.label}>
          <strong>
            {values[index].toLocaleString("de-DE")}
            {stat.suffix}
          </strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
