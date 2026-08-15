"use client";

import { useState } from "react";

type Project = {
  src: string;
  title: string;
  detail: string;
};

export default function ProjectSlider({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  function move(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + projects.length) % projects.length);
  }

  const slides = [-1, 0, 1].map((offset) => {
    const index = (activeIndex + offset + projects.length) % projects.length;
    return { ...projects[index], index, offset };
  });

  return (
    <div className="project-carousel" aria-label="Ausgewählte Kundenprojekte">
      <div className="project-carousel-stage">
        {slides.map((item) => (
          <button
            className={`project-carousel-slide ${item.offset === 0 ? "is-active" : item.offset < 0 ? "is-previous" : "is-next"}`}
            type="button"
            key={`${item.src}-${item.offset}`}
            onClick={() => item.offset === 0 ? move(1) : setActiveIndex(item.index)}
            aria-label={`${item.title}${item.offset === 0 ? ", nächstes Bild anzeigen" : " anzeigen"}`}
          >
            <img src={item.src} alt={`${item.title} – KoTec Fahrzeugeinrichtung`} />
          </button>
        ))}
      </div>
      <div className="project-carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Vorheriges Bild">←</button>
        <span>{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => move(1)} aria-label="Nächstes Bild">→</button>
      </div>
    </div>
  );
}
