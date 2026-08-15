"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "kotec-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setVisible(!window.localStorage.getItem(STORAGE_KEY));
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function save(choice: "necessary" | "all") {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Cookie-Einstellungen">
      <div className="cookie-copy">
        <strong>Ihre Privatsphäre</strong>
        <p>
          Wir verwenden technisch notwendige Speicherung für die Funktion dieser
          Website. Optionale Dienste – etwa Instagram – werden erst nach Ihrer
          Einwilligung geladen. <a href="#datenschutz">Mehr erfahren</a>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="button cookie-secondary" onClick={() => save("necessary")}>
          Nur notwendige
        </button>
        <button type="button" className="button button-primary" onClick={() => save("all")}>
          Alle akzeptieren
        </button>
      </div>
    </aside>
  );
}
