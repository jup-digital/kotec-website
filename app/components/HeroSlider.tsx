"use client";

export default function HeroSlider() {
  return (
    <div className="hero-slider" aria-label="KoTec Fahrzeugeinrichtung">
      <video
        className="hero-door-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/kotec-hero-poster.png"
      >
        <source src="/images/kotec-hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
