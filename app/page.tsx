"use client";

import { useEffect, useRef, useState } from "react";

const divisions = [
  ["KoTec", "Fahrzeugeinrichtung", "Das Herzstück. Individuelle Einrichtungen mit modularen Systemen."],
  ["KoCargo", "Innenverkleidungen", "Innenverkleidungen und Montagesysteme für Ihren Cargo Space."],
  ["KoElec", "Fahrzeugelektronik", "Intelligente Elektronik-Lösungen für moderne Transporter."],
  ["KoDeliv", "Paketdienste", "Speziallösungen für Paketdienste und Logistik."],
  ["KoSpec", "Sonderbau", "Individuallösungen nach Ihren Anforderungen."],
  ["KoOntop", "Dachträger", "Dachträger, Streben und Zubehör für maximale Nutzfläche."],
  ["KoUnder", "Unterflursysteme", "Versteckte Stauraumlösungen unter dem Fahrzeugboden."],
  ["KoBus", "Flottenmanagement", "Ganzheitliche Lösungen für Fuhrparks."],
];

const divisionImages = [
  "/images/divisions/kotec.png",
  "/images/divisions/kocargo.png",
  "/images/divisions/koelec.png",
  "/images/divisions/kodeliv.png",
  "/images/divisions/kospec.png",
  "/images/divisions/koontop.png",
  "/images/divisions/kounder.png",
  "/images/divisions/kobus.png",
];

const galleryImages = [
  "/images/references/referenz-behoerdenfahrzeug.jpg",
  "/images/references/referenz-buero-vermessung.jpg",
  "/images/references/referenz-elektrikermobil.jpg",
  "/images/references/referenz-gaertnermobil.jpg",
  "/images/references/referenz-hydraulik-0266.jpg",
  "/images/references/referenz-hydraulik-werkstatt.jpg",
  "/images/references/referenz-kommunalfahrzeug.jpg",
  "/images/references/referenz-malermobil.jpg",
  "/images/references/referenz-sanitaer.jpg",
  "/images/references/referenz-schornsteinfeger.jpg",
  "/images/references/referenz-van-interior.webp",
  "/images/references/referenz-van-racking.webp",
  "/images/references/referenz-van-racking-2.webp",
];

const faqs = [
  ["Welche Fahrzeuge baut KoTec aus?", "KoTec plant markenunabhängig und realisiert Einrichtungen für Transporter und Nutzfahrzeuge unterschiedlicher Hersteller und Fahrzeugklassen."],
  ["Sind individuelle Sonderlösungen möglich?", "Ja. Neben modularen Systemen entwickelt KoTec passgenaue Sonderlösungen für Fahrzeug, Gewerk, Ladung und täglichen Arbeitsablauf."],
  ["Können komplette Flotten einheitlich ausgebaut werden?", "Ja. KoTec plant reproduzierbare Ausbaustandards für kleine und große Flotten und setzt diese verlässlich und termingerecht um."],
  ["Übernimmt KoTec auch elektrische Systeme?", "Ja. Beleuchtung, Energieversorgung und weitere Fahrzeugelektronik werden passend zur Einrichtung geplant und fachgerecht integriert."],
  ["Wie läuft ein Projekt ab?", "Nach Beratung und Bestandsaufnahme folgen Planung, Abstimmung, Fertigung, Einbau sowie die gemeinsame Übergabe des einsatzbereiten Fahrzeugs."],
];

function CountUp({ end, suffix, locale = "de-DE" }: { end: number; suffix: string; locale?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }
    let frame = 0;
    let timeout = 0;
    let start = 0;
    const duration = 1800;
    const run = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(run);
      else timeout = window.setTimeout(() => {
        start = 0;
        setValue(0);
        frame = requestAnimationFrame(run);
      }, 3600);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) frame = requestAnimationFrame(run);
    }, { threshold: 0.35 });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [end]);

  return <span ref={ref}>{value.toLocaleString(locale)}{suffix}</span>;
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-flicker" aria-hidden="true" />
        <header className="nav shell">
          <a className="logo" href="#top" aria-label="KoTec Startseite">
            <img src="/images/kotec-logo-white.png" alt="KoTec – Konzepte für Transporter" />
          </a>
          <nav aria-label="Hauptnavigation">
            <a href="#leistungen">Leistungen</a>
            <a href="#referenzen">Referenzen</a>
            <a href="#ueber-uns">Über uns</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <a className="button button-outline" href="#kontakt">Angebot anfragen <span>→</span></a>
        </header>
        <div className="hero-copy shell">
          <p className="eyebrow">Individuelle Fahrzeugeinrichtungen</p>
          <h1>Wir machen<br />Ihre Werkstatt<br />mobil.</h1>
          <p className="lead">Passgenaue Lösungen für mehr Effizienz, Sicherheit und Ordnung – genau so, wie Sie sie brauchen.</p>
          <div className="hero-lower">
            <a className="button button-dark" href="#system">Mehr erfahren <span>→</span></a>
            <div className="hero-stats">
              <div>
                <strong><CountUp end={25} suffix="+" /></strong>
                <span>Jahre Erfahrung</span>
              </div>
              <div>
                <strong><CountUp end={5000} suffix="+" /></strong>
                <span>Umgebaute Fahrzeuge</span>
              </div>
              <div>
                <strong><CountUp end={100} suffix="%" /></strong>
                <span>Individuelle Planung</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="system-section" id="system">
        <div className="shell">
          <div className="system-grid">
            <div className="blueprint" role="img" aria-label="Technische Doppelzeichnung eines ausgebauten Transporters" />
            <div className="system-copy">
              <div className="system-benefits" aria-label="KoTec Qualitätsmerkmale">
                <span>Passgenau & sicher</span>
                <span>Individuell geplant</span>
                <span>Qualität, die bleibt</span>
              </div>
              <p className="section-label">Herstellerübergreifend geplant</p>
              <h2>Das Beste aus<br />jedem System.</h2>
              <p className="strong-copy">KoTec plant markenunabhängig und kombiniert hochwertige Systeme führender Hersteller – unter anderem Modul-System und Sortimo – passgenau für Fahrzeug, Einsatz und Arbeitsablauf.</p>
              <p>Statt an ein einzelnes System gebunden zu sein, wählen wir für jede Aufgabe die technisch und qualitativ überzeugendste Lösung – fachgerecht geplant, verbaut und dokumentiert.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="divisions" id="leistungen">
        <div className="shell">
          <div className="section-heading light">
            <p className="section-label">Leistungsbereiche</p>
            <h2>Eine Marke.<br />Acht Spezialisten.</h2>
            <p>KoTec bündelt Lösungen für Transporter, Nutzfahrzeuge und mobile Arbeitswelten.</p>
          </div>
          <div className="division-grid">
            {divisions.map(([name, category, copy], index) => (
              <article className={`glass-card card-${index + 1}`} key={name}>
                <div className="division-icon" aria-hidden="true">
                  <img src={divisionImages[index]} alt="" />
                </div>
                <div>
                  <h3>{name.slice(0, 2)}<em>{name.slice(2)}</em></h3>
                  <p className="card-category">{category}</p>
                  <p>{copy}</p>
                </div>
                <button aria-label={`${name} Details ansehen`}>↗</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="references" id="referenzen">
        <div className="shell">
          <p className="section-label">Referenzen</p>
          <h2>Mobile Werkstätten.<br />Realisiert für echte Einsätze.</h2>
          <div className="reference-stack" aria-label="KoTec Referenzbilder">
            {galleryImages.map((image, index) => (
              <figure className="reference-card" key={image} style={{ zIndex: index + 1 }}>
                <img src={image} alt={`KoTec Referenzfahrzeug ${index + 1} von ${galleryImages.length}`} />
                <span>{String(index + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="process" id="ueber-uns">
        <div className="shell">
          <p className="section-label">Ablauf</p>
          <h2>Von der Beratung bis<br />zum fertigen Fahrzeug.</h2>
          <div className="steps">
            {[
              ["01", "Beratung", "Wir analysieren Ihre Anforderungen und Einsatzbereiche."],
              ["02", "Planung", "Passgenaue 3D-Planung und Abstimmung bis ins Detail."],
              ["03", "Fertigung & Einbau", "Fachgerechter Einbau mit höchster Präzision."],
              ["04", "Übergabe", "Einweisung und Übergabe – startklar für den Einsatz."],
            ].map(([n, title, copy]) => (
              <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="about">
        <div className="shell about-grid">
          <div className="about-visual"><img src="/images/kotec-van-light.png" alt="KoTec Transporter vor der Werkstatt" /></div>
          <div className="about-copy">
            <p className="section-label">Über KoTec</p>
            <h2>Erfahrung, die<br />mobil macht.</h2>
            <p className="about-lead">KoTec – Kollmann Fahrzeugeinrichtungen ist Spezialist für individuelle und modulare Fahrzeuglösungen.</p>
            <p>Seit mehr als 25 Jahren entstehen in Wermelskirchen mobile Arbeitswelten, die Menschen im täglichen Einsatz unterstützen. Von der ersten Idee über die markenunabhängige Systemauswahl bis zum fertigen Fahrzeug denkt KoTec jedes Projekt konsequent aus Sicht des Anwenders.</p>
            <div className="about-values"><span>Präzise geplant</span><span>Robust gebaut</span><span>Persönlich betreut</span></div>
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="shell faq-grid">
          <div><p className="section-label">FAQ</p><h2>Häufige<br />Fragen.</h2></div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="kontakt">
        <div className="shell contact-panel">
          <div><p className="section-label">Ihr Projekt</p><h2>Bereit für Ihre<br />mobile Werkstatt?</h2></div>
          <div><p>Lassen Sie uns über Ihr Fahrzeug und Ihren Einsatz sprechen.</p><a className="button button-light" href="mailto:info@kotec-kit.de">Jetzt Angebot anfordern <span>→</span></a></div>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <div className="logo"><img src="/images/kotec-logo-white.png" alt="KoTec – Konzepte für Transporter" /></div>
          <div><span>Navigation</span><a href="#leistungen">Leistungen</a><a href="#referenzen">Referenzen</a><a href="#ueber-uns">Über uns</a></div>
          <div><span>Unternehmen</span><a href="#ueber-uns">Über uns</a><a href="#kontakt">Kontakt</a><a href="#kontakt">Jobs</a></div>
          <div><span>Kontakt</span><p>KoTec – Kollmann Fahrzeugeinrichtungen<br />42929 Wermelskirchen</p><a href="mailto:info@kotec-kit.de">info@kotec-kit.de</a></div>
        </div>
        <div className="shell legal"><span>© 2026 KoTec</span><span><a href="/datenschutz">Datenschutz</a> · <a href="/impressum">Impressum</a> · Cookies</span></div>
      </footer>
    </main>
  );
}
