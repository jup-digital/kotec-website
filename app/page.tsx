import AnimatedStats from "./components/AnimatedStats";
import CookieConsent from "./components/CookieConsent";
import HeroSlider from "./components/HeroSlider";
import ProjectSlider from "./components/ProjectSlider";
import RevealMotion from "./components/RevealMotion";
import SiteHeader from "./components/SiteHeader";

const services = [
  {
    number: "01",
    hoverImage: "/images/referenzen/gewerke/werkstattwagen.webp",
    title: "Fahrzeugeinrichtungen",
    text: "Modulare und individuelle Einrichtungen, abgestimmt auf Fahrzeug, Gewerk und täglichen Arbeitsablauf.",
    details: [
      { title: "Laderaumverkleidung", text: "Robuste Innenverkleidungen schützen Fahrzeug und Ladung im täglichen Einsatz." },
      { title: "Transport- und Ladungssicherung", text: "Passende Halterungen und Sicherungssysteme für Material, Werkzeug und Maschinen." },
      { title: "Be- und Entlüftungssysteme", text: "Fahrzeugspezifische Lösungen für einen sicheren und kontrollierten Luftaustausch." },
      { title: "Ordnungssysteme und mobile Werkstatteinrichtungen", text: "Übersichtliche Module, Schubladen und Arbeitsflächen für effiziente Abläufe vor Ort." },
      { title: "Elektrische Systeme", text: "Bedarfsgerecht geplante Stromversorgung, Beleuchtung und technische Komponenten." },
    ],
  },
  {
    number: "02",
    hoverImage: "/images/referenzen/hires-logistics.webp",
    title: "Flotten-\nmanagement",
    text: "Einheitliche, reproduzierbare Ausbauten für kleine und große Flotten – verlässlich geplant und termingerecht umgesetzt.",
    details: [
      { title: "Konzeptionelle Einrichtungsplanung", text: "Reproduzierbare Ausbaukonzepte, abgestimmt auf Fahrzeugtypen, Teams und Einsatzprofile." },
      { title: "GGVS", text: "Schulungen und fachgerechte Umsetzungen nach GGVS." },
      { title: "UVV gemäß DGUV", text: "Prüfung, Schulungen und Umsetzung nach UVV gemäß DGUV." },
    ],
  },
  {
    number: "03",
    hoverImage: "/images/referenzen/gewerke/sonderfahrzeug.webp",
    title: "Sonderlösungen",
    text: "Technisch durchdachte Spezialausbauten für besondere Aufgaben, Geräte und Einsatzbedingungen.",
    details: [
      { title: "Kommunal- und Behördenfahrzeuge", text: "Robuste, übersichtliche Lösungen für technische und öffentliche Einsätze." },
      { title: "Mobile Werkstätten", text: "Arbeitsplätze, Maschinenaufnahmen und Energieversorgung direkt im Fahrzeug." },
      { title: "Individuelle Sonderkonstruktionen", text: "Passgenaue Halterungen, Einbauten und technische Komponenten für Ihren Bedarf." },
    ],
  },
];

const completedConversions = [
  { src: "/images/referenzen/gewerke/elektrikermobil.webp", title: "Elektrikermobil", detail: "Beidseitige Regale und Sortierkästen für Material und Werkzeug" },
  { src: "/images/referenzen/gewerke/sanitaer-heizung-klima.webp", title: "Sanitär, Heizung & Klimatechnik", detail: "Modulare Aufbewahrung für Kleinteile, Werkzeug und Installationsmaterial" },
  { src: "/images/referenzen/gewerke/malermobil.webp", title: "Malermobil", detail: "Offene Regale und Materialwannen mit großzügiger Ladefläche" },
  { src: "/images/referenzen/gewerke/gaertnermobil.webp", title: "Gärtnermobil", detail: "Maßgefertigte Aufnahme für Geräte, Material und Schubkarre" },
  { src: "/images/referenzen/gewerke/schornsteinfeger.webp", title: "Schornsteinfegerfahrzeug", detail: "Sichere Halterung für Leitern und berufsspezifische Ausrüstung" },
  { src: "/images/referenzen/gewerke/werkstattwagen.webp", title: "Werkstattwagen", detail: "Mobiler Arbeitsplatz mit Schubladen, Maschinen und ausziehbarer Werkbank" },
  { src: "/images/referenzen/gewerke/hydraulikwerkstattwagen.webp", title: "Hydraulikwerkstattwagen", detail: "Voll ausgestattete mobile Werkstatt mit Werkbank und umfangreichem Stauraum" },
  { src: "/images/referenzen/gewerke/buero-vermessung.webp", title: "Büro- & Vermessungsfahrzeug", detail: "Mobiler Arbeitsplatz mit Klapptisch, Notebookfläche und Sitzmöglichkeit" },
  { src: "/images/referenzen/gewerke/behoerdenfahrzeug.webp", title: "Behördenfahrzeug", detail: "Robuster, übersichtlicher Ausbau für technische Einsätze" },
  { src: "/images/referenzen/gewerke/kommunalfahrzeug.webp", title: "Kommunalfahrzeug", detail: "Individuelle Halterungen und Stauraumlösungen für den täglichen Einsatz" },
  { src: "/images/referenzen/gewerke/sonderfahrzeug.webp", title: "Sonderfahrzeug", detail: "Fahrzeugspezifische Technik- und Geräteaufnahme für besondere Aufgaben" },
  { src: "/images/referenzen/archiv/20180709_211202.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20180709_211207.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20180709_211211.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190406_160228.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190406_160243.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190406_160257.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190406_173714.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190406_173730.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190731_190734.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190731_190742.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190731_190811.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190812_150959.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190812_151027.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190812_151047.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190812_204147.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190812_204220.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190814_192739.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/20190814_192754.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/CIMG0602.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/CIMG0816.jpg", title: "Fahrzeugeinrichtung", detail: "" },
  { src: "/images/referenzen/archiv/CIMG0820.jpg", title: "Fahrzeugeinrichtung", detail: "" },
];

export default function Home() {
  return (
    <main>
      <RevealMotion />
      <SiteHeader />

      <section className="hero" id="top">
        <HeroSlider />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">KoTec · Konzepte für Transporter</p>
          <h1>
            Wir machen Ihre
            <span>Werkstatt mobil.</span>
          </h1>
          <div className="hero-summary-row">
            <p className="hero-lead">
              Individuelle Fahrzeugeinrichtungen für Handwerk, Flotten und Sonderlösungen –
              von der ersten Idee bis zum einsatzbereiten Fahrzeug.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#kontakt">Projekt anfragen <span>↗</span></a>
              <a className="button button-ghost" href="#referenzen">Referenzen ansehen <span>→</span></a>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#intro" aria-label="Weiter nach unten">↓</a>
        <AnimatedStats />
      </section>

      <div className="hero-credentials" aria-label="KoTec Leistungsversprechen">
        <span>Markenunabhängig</span>
        <span>Individuelle 3D-Planung</span>
        <span>Montage aus einer Hand</span>
      </div>

      <section className="manufacturers section" id="intro" aria-labelledby="hersteller-title">
        <div className="manufacturer-copy">
          <p className="kicker dark">Herstellerübergreifend geplant</p>
          <h2 id="hersteller-title">Das Beste aus jedem System.</h2>
          <p className="manufacturer-lead">
            KoTec plant markenunabhängig und kombiniert hochwertige Systeme
            führender Hersteller passgenau für Fahrzeug, Einsatz und Arbeitsablauf.
          </p>
          <p>
            Statt an ein einzelnes System gebunden zu sein, wählen wir für jede
            Aufgabe die technisch und qualitativ überzeugendste Lösung –
            fachgerecht geplant, verbaut und dokumentiert.
          </p>
          <a className="text-cta" href="#kontakt">Kostenlose Erstberatung anfragen <span>→</span></a>
        </div>
        <div className="manufacturer-grid">
          <a className="manufacturer-card" href="https://www.modul-system.de/" target="_blank" rel="noreferrer">
            <span className="manufacturer-number">01</span>
            <div className="manufacturer-logo">
              <img src="/images/brands/modul-system.png" alt="Modul-System" />
            </div>
            <p>Modulare Fahrzeugeinrichtungen und Stauraumlösungen</p>
            <strong>Website öffnen <span aria-hidden="true">↗</span></strong>
          </a>
          <a className="manufacturer-card" href="https://www.sortimo.de/" target="_blank" rel="noreferrer">
            <span className="manufacturer-number">02</span>
            <div className="manufacturer-logo">
              <img src="/images/brands/sortimo.png" alt="Sortimo" />
            </div>
            <p>Fahrzeugeinrichtungen und mobile Ordnungssysteme</p>
            <strong>Website öffnen <span aria-hidden="true">↗</span></strong>
          </a>
        </div>
      </section>

      <section className="services section" id="leistungen">
        <div className="section-heading services-heading">
          <div>
            <p className="kicker">Leistungsspektrum</p>
            <h2>Von der Idee bis zum fertigen Fahrzeug.</h2>
          </div>
          <p>Modular gedacht. Individuell geplant. Professionell montiert.</p>
        </div>
        <div className="service-feature-panel">
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" id={`service-${service.number}`} key={service.number}>
                <div className="service-visual">
                  <img className="service-hover-photo" src={service.hoverImage} alt={`${service.title} von KoTec`} />
                  <span className="service-number">{service.number}</span>
                </div>
                <div className="service-content">
                  <p className="service-label">Leistungsbereich {service.number}</p>
                  <h3>
                    {service.number === "01" ? (
                      <>Fahrzeug-<br />Einrichtungen</>
                    ) : (
                      <>Flotten-<br />Management</>
                    )}
                  </h3>
                  <p className="service-summary">{service.text}</p>
                  <ul className="service-details">
                    {service.details.map((detail) => (
                      <li key={detail.title}>
                        <details>
                          <summary>
                            <strong>{detail.title}</strong>
                            <i aria-hidden="true">+</i>
                          </summary>
                          {detail.text && <span>{detail.text}</span>}
                        </details>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
        <figure className="system-overview">
          <img src="/images/modul-system-overview.png" alt="Übersicht von Modul-System Fahrzeugeinrichtung, Dachsystem, Modul-Express, Modul-Floor und Modul-Connect" loading="lazy" />
        </figure>
      </section>

      <section className="conversions section" id="referenzen" aria-labelledby="umbauten-title">
        <div className="conversion-intro">
          <div>
            <p className="kicker">Ausgewählte Projekte</p>
            <h2 id="umbauten-title">Ausgebaut für<br />den echten Einsatz.</h2>
          </div>
          <p>
            Keine Lösung von der Stange: Diese Fahrzeuge wurden für konkrete
            Gewerke, Arbeitswege und Anforderungen geplant.
          </p>
        </div>
        <ProjectSlider projects={completedConversions} />
      </section>

      <section className="process section">
        <div className="process-layout">
          <figure className="process-visual">
            <img src="/images/modul-3d-sketch.jpeg" alt="3D-Planung einer individuellen Fahrzeugeinrichtung" loading="lazy" />
            <img className="process-blueprint" src="/images/technical-blueprint-modules.png" alt="" aria-hidden="true" />
          </figure>
          <div className="process-heading">
            <p className="kicker">Planung &amp; Ablauf</p>
            <h2><span>Von der Idee</span><span>bis zum fertigen Fahrzeug.</span></h2>
            <p>Vier Schritte, ein Ansprechpartner – persönlich geplant, verlässlich umgesetzt und langfristig betreut.</p>
          </div>
          <ol className="process-list">
            <li>
              <a href="#kontakt">
                <span>01</span>
                <div>
                  <strong>Beratung &amp; Bedarfsanalyse</strong>
                  <p>Wir klären Fahrzeug, Gewerk, Material und tägliche Arbeitsabläufe – auf Wunsch direkt bei Ihnen vor Ort.</p>
                </div>
                <b aria-hidden="true">→</b>
              </a>
            </li>
            <li>
              <a href="#kontakt">
                <span>02</span>
                <div>
                  <strong>Planung und 3D-Abstimmung</strong>
                  <p>Wir entwickeln die passende Aufteilung für kurze Wege, optimales Ladevolumen und hohe Sicherheit.</p>
                </div>
                <b aria-hidden="true">→</b>
              </a>
            </li>
            <li>
              <a href="#kontakt">
                <span>03</span>
                <div>
                  <strong>Fachgerechte Montage</strong>
                  <p>Der Ausbau wird termingerecht in Wermelskirchen, beim Autohaus oder bei passenden Voraussetzungen vor Ort montiert.</p>
                </div>
                <b aria-hidden="true">→</b>
              </a>
            </li>
            <li>
              <a href="#kontakt">
                <span>04</span>
                <div>
                  <strong>Übergabe und Service</strong>
                  <p>Auch nach der Übergabe bleiben wir für Erweiterungen, Anpassungen und technische Fragen Ihr Ansprechpartner.</p>
                </div>
                <b aria-hidden="true">→</b>
              </a>
            </li>
          </ol>
        </div>
      </section>

      <section className="faq section" id="faq">
        <div className="faq-heading">
          <p className="kicker dark">Häufige Fragen</p>
          <h2>Gut zu wissen,<br />bevor es losgeht.</h2>
          <p>
            Ihre Frage ist nicht dabei? Rufen Sie uns an – wir beraten Sie
            persönlich und ohne Umwege.
          </p>
          <a className="text-cta" href="tel:+492196889870">02196 88 98 70 <span>→</span></a>
        </div>
        <div className="faq-list">
          <details id="datenschutz">
            <summary>Für welche Fahrzeugmarken bietet KoTec Ausbauten an?<span>+</span></summary>
            <p>Wir planen Einrichtungen für Nutzfahrzeuge unterschiedlicher Hersteller und Größenklassen. Entscheidend sind Fahrzeugmodell, Laderaum und Ihr konkreter Einsatzzweck.</p>
          </details>
          <details>
            <summary>Wie läuft die Planung einer Fahrzeugeinrichtung ab?<span>+</span></summary>
            <p>Nach einer persönlichen Bedarfsanalyse entwickeln wir eine passende Lösung und stimmen die Aufteilung mit Ihnen ab. Auf Wunsch wird die Einrichtung in einer 3D-Ansicht visualisiert.</p>
          </details>
          <details>
            <summary>Sind auch individuelle Sonderausbauten möglich?<span>+</span></summary>
            <p>Ja. Neben modularen Einrichtungen realisieren wir Sonderlösungen für Handwerk, Kommunen, Behörden, Vermessung, mobile Werkstätten und weitere Spezialanwendungen.</p>
          </details>
          <details>
            <summary>Wo wird die Einrichtung montiert?<span>+</span></summary>
            <p>Die Montage erfolgt in unseren Hallen in Wermelskirchen, beim ausgewählten Autohaus oder – bei geeigneten räumlichen Voraussetzungen – bei Ihnen vor Ort.</p>
          </details>
          <details>
            <summary>Wie lange dauert ein Fahrzeugausbau?<span>+</span></summary>
            <p>Das hängt vom Fahrzeug, dem Umfang und der Verfügbarkeit der Komponenten ab. Nach der Planung erhalten Sie von uns einen abgestimmten und verlässlichen Montagetermin.</p>
          </details>
          <details>
            <summary>Bietet KoTec auch Service nach der Übergabe?<span>+</span></summary>
            <p>Ja. Unser Service endet nicht mit der Fahrzeugübergabe. Bei Anpassungen, Erweiterungen oder technischen Fragen bleiben wir Ihr persönlicher Ansprechpartner.</p>
          </details>
        </div>
      </section>

      <section className="about" id="unternehmen">
        <div className="about-image">
          <img src="/images/services-vehicle-stage.jpg" alt="KoTec Werkstattfahrzeug mit geöffneter Fahrzeugeinrichtung vor moderner Architektur" loading="lazy" />
        </div>
        <div className="about-heading">
          <p className="kicker">Über KoTec</p>
          <h2>Erfahrung trifft<br />auf neue Technik.</h2>
        </div>
        <div className="about-copy">
          <p>
            Seit der Übernahme im Jahr 2001 richtet KOLLMANN
            Fahrzeugeinrichtungen den Fokus auf moderne Technik, Qualität und
            persönlichen Service. Das Leistungsspektrum reicht heute von
            modularen Standardeinrichtungen bis zu komplexen Sonderausbauten.
          </p>
          <p>
            Seit 2008 arbeiten wir in unseren eigenen Hallen in Wermelskirchen
            für Automobilhäuser, Kommunalbetriebe, Mittelstand und Handwerk.
          </p>
          <div className="about-facts">
            <span><strong>2001</strong>Übernahme von I. Paul und Neuausrichtung auf Technik, Qualität und Service.</span>
            <span><strong>2001–08</strong>Ausbau zum Komplettangebot mit Sonderbauten, Belüftung, Verkleidung und Ladungssicherung.</span>
            <span><strong>2008</strong>Neuer Standort in Wermelskirchen für wachsende Anforderungen.</span>
            <span><strong>Heute</strong>Partner für Automobilhandel, Kommunen, Mittelstand und Handwerk.</span>
          </div>
          <div className="trust-badges" aria-label="Qualitätsmerkmale">
            <span>Crashgetestete Systeme</span>
            <span>TÜV / GS geprüft</span>
            <span>5 Jahre Installationsgarantie</span>
          </div>
        </div>
      </section>

      <section className="contact section" id="kontakt">
        <p className="kicker">Kontakt</p>
        <h2>Sprechen wir über<br />Ihr Fahrzeug.</h2>
        <p className="contact-lead">
          Ob Neuausstattung, Erweiterung oder Beratung zum Modul-System –
          wir freuen uns auf Ihre Anfrage.
        </p>
        <div className="contact-panel">
          <div className="contact-details">
            <p className="contact-tab">Kontakt &amp; Standort</p>
            <h3>Kollmann Fahrzeugeinrichtungen</h3>
            <div>
              <span>Adresse</span>
              <address>Kolfhausen 9<br />42929 Wermelskirchen</address>
            </div>
            <div>
              <span>Telefon & Fax</span>
              <a href="tel:+492196889870">Tel. +49 (0) 2196 88 98 70</a>
              <p>Fax +49 (0) 2196 88 98 71</p>
            </div>
            <div>
              <span>E-Mail</span>
              <a href="mailto:info@kotec-kft.de">info@kotec-kft.de</a>
            </div>
            <div>
              <span>Öffnungszeiten</span>
              <p>Montag–Freitag · 7:30–16:30 Uhr</p>
            </div>
          </div>
          <div className="contact-action">
            <p className="kicker dark">Projektanfrage</p>
            <h3>Schildern Sie uns kurz Ihr Vorhaben.</h3>
            <p>
              Wir melden uns mit einer unverbindlichen Einschätzung und beraten
              Sie gerne auch bei Ihnen vor Ort.
            </p>
            <div>
              <a className="button button-dark" href="mailto:info@kotec-kft.de?subject=Projektanfrage%20Fahrzeugeinrichtung">
                E-Mail schreiben <span>↗</span>
              </a>
              <a className="contact-phone" href="tel:+492196889870">Direkt anrufen <span>→</span></a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <span className="footer-brand-symbol">
              <img src="/images/kotec-logo-dark-transparent.png" alt="" />
            </span>
            <span className="footer-brand-wordmark">Konzepte für<br />Transporter</span>
          </div>
          <div className="footer-contact">
            <span>Projekt starten</span>
            <a href="tel:+492196889870">+49 (0) 2196 88 98 70</a>
            <a href="mailto:info@kotec-kft.de">info@kotec-kft.de</a>
          </div>
          <nav className="footer-nav" aria-label="Navigation im Footer">
            <a href="#leistungen">Leistungen</a>
            <a href="#referenzen">Referenzen</a>
            <a href="#unternehmen">Über uns</a>
            <a href="#faq">FAQ</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
        </div>
        <div className="legal" id="rechtliches">
          <details>
            <summary>Impressum</summary>
            <div>
              <h3>Angaben gemäß § 5 TMG</h3>
              <p>KOLLMANN Fahrzeugeinrichtungen<br />Inhaber: Fabian Kollmann<br />Kolfhausen 9 · 42929 Wermelskirchen</p>
              <p>Telefon: +49 (0) 2196 88 98 70<br />Fax: +49 (0) 2196 88 98 71<br />E-Mail: info@kotec-kft.de</p>
            </div>
          </details>
          <details>
            <summary>Datenschutz</summary>
            <div>
              <h3>Datenschutzhinweise</h3>
              <p>Verantwortlicher im Sinne der DSGVO ist Fabian Kollmann, Kolfhausen 9, 42929 Wermelskirchen. Beim rein informatorischen Besuch werden technisch notwendige Server-Logdaten verarbeitet. Bei einer Kontaktaufnahme verwenden wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage. Auskunfts-, Berichtigungs-, Löschungs- und Widerspruchsrechte können Sie jederzeit unter info@kotec-kft.de geltend machen.</p>
              <p>Ihre Auswahl zu den Cookie-Einstellungen wird ausschließlich lokal in Ihrem Browser gespeichert. Analyse-, Marketing- oder externe Social-Media-Dienste werden nicht ohne Ihre Einwilligung geladen.</p>
            </div>
          </details>
          <details>
            <summary>AGB</summary>
            <div>
              <h3>Allgemeine Geschäftsbedingungen</h3>
              <p>Die vollständigen Allgemeinen Geschäftsbedingungen erhalten Sie auf Anfrage per E-Mail an info@kotec-kft.de.</p>
            </div>
          </details>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} KOLLMANN Fahrzeugeinrichtungen</span>
          <a href="#top">Nach oben ↑</a>
        </div>
      </footer>
      <a className="back-to-top" href="#top" aria-label="Zurück nach oben">↑</a>
      <CookieConsent />
    </main>
  );
}
