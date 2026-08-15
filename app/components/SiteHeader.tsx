"use client";

import { useEffect, useRef, useState } from "react";

export default function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      setHidden(currentY > 110 && currentY > lastY.current);
      lastY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${hidden ? " is-hidden" : ""}${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label="KoTec Startseite">
        <img src="/images/kotec-logo-white-thick.png" alt="KoTec – Konzepte für Transporter" />
      </a>
      <nav aria-label="Hauptnavigation">
        <a href="#leistungen">Leistungen</a>
        <a href="#referenzen">Referenzen</a>
        <a href="#unternehmen">Über uns</a>
        <a href="#kontakt">Kontakt</a>
      </nav>
      <a className="header-cta" href="#kontakt">Projekt starten <span>↗</span></a>
    </header>
  );
}
