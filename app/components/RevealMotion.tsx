"use client";

import { useEffect } from "react";

const revealSelector = [
  "h1",
  "h2",
  ".kicker",
  ".hero-lead",
  ".section-heading > p",
  ".manufacturer-lead",
  ".conversion-intro > p",
  ".faq-heading > p",
  ".contact-lead",
  ".service-card",
  ".process-list li",
  ".project-showcase",
  ".about-copy",
  ".faq-list details",
  ".contact-panel",
].join(",");

export default function RevealMotion() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      elements.forEach((element) => element.classList.add("reveal-visible"));
      return;
    }

    elements.forEach((element) => {
      element.classList.add("reveal-item");
      const siblings = Array.from(element.parentElement?.children ?? []);
      const siblingIndex = siblings.indexOf(element);
      element.style.setProperty("--reveal-delay", `${Math.min(Math.max(siblingIndex, 0), 4) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).classList.add("reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
