"use client";

import { useEffect, useRef } from "react";
import lottie from "lottie-web";

type IconKind = "van" | "fleet" | "special" | "workshop" | "secure" | "electric";

const navy = [0.063, 0.11, 0.192, 1];
const blue = [0.29, 0.47, 0.65, 1];

function rect(name: string, position: number[], size: number[], radius = 3) {
  return {
    ty: "gr",
    nm: name,
    it: [
      { ty: "rc", p: { a: 0, k: position }, s: { a: 0, k: size }, r: { a: 0, k: radius } },
      { ty: "st", c: { a: 0, k: navy }, o: { a: 0, k: 100 }, w: { a: 0, k: 3 }, lc: 2, lj: 2 },
      { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
    ],
  };
}

function ellipse(name: string, position: number[], size: number[]) {
  return {
    ty: "gr",
    nm: name,
    it: [
      { ty: "el", p: { a: 0, k: position }, s: { a: 0, k: size } },
      { ty: "st", c: { a: 0, k: blue }, o: { a: 0, k: 100 }, w: { a: 0, k: 4 }, lc: 2, lj: 2 },
      { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
    ],
  };
}

function iconShapes(kind: IconKind) {
  if (kind === "van") return [
    rect("Fahrzeug", [58, 64], [78, 38], 7),
    rect("Kabine", [82, 51], [28, 20], 4),
    ellipse("Rad links", [40, 84], [17, 17]),
    ellipse("Rad rechts", [82, 84], [17, 17]),
  ];
  if (kind === "fleet") return [
    rect("Fahrzeug hinten", [58, 48], [65, 28], 5),
    rect("Fahrzeug mitte", [58, 65], [72, 31], 5),
    rect("Fahrzeug vorne", [58, 83], [80, 34], 5),
  ];
  if (kind === "special") return [
    ellipse("Technik", [60, 60], [55, 55]),
    rect("Achse waagerecht", [60, 60], [72, 8], 4),
    rect("Achse senkrecht", [60, 60], [8, 72], 4),
    ellipse("Kern", [60, 60], [18, 18]),
  ];
  if (kind === "workshop") return [
    rect("Schrank", [60, 60], [66, 70], 4),
    rect("Schublade eins", [60, 44], [48, 10], 2),
    rect("Schublade zwei", [60, 60], [48, 10], 2),
    rect("Schublade drei", [60, 76], [48, 10], 2),
  ];
  if (kind === "secure") return [
    rect("Sicherung", [60, 62], [62, 70], 24),
    rect("Riegel", [60, 58], [38, 8], 4),
    ellipse("Schloss", [60, 75], [15, 15]),
  ];
  return [
    rect("Strom links", [48, 50], [12, 45], 5),
    rect("Strom rechts", [72, 70], [12, 45], 5),
    rect("Verbindung", [60, 60], [42, 10], 5),
    ellipse("Impuls", [60, 60], [76, 76]),
  ];
}

function makeAnimation(kind: IconKind) {
  return {
    v: "5.12.2",
    fr: 30,
    ip: 0,
    op: 90,
    w: 120,
    h: 120,
    nm: `${kind} service icon`,
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: kind,
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: kind === "special" ? 1 : 0, k: kind === "special" ? [{ t: 0, s: [0] }, { t: 90, s: [360] }] : 0 },
          p: {
            a: 1,
            k: [
              { t: 0, s: [60, 63, 0], e: [60, 57, 0] },
              { t: 45, s: [60, 57, 0], e: [60, 63, 0] },
              { t: 90, s: [60, 63, 0] },
            ],
          },
          a: { a: 0, k: [60, 60, 0] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [96, 96, 100], e: [104, 104, 100] },
              { t: 45, s: [104, 104, 100], e: [96, 96, 100] },
              { t: 90, s: [96, 96, 100] },
            ],
          },
        },
        ao: 0,
        shapes: iconShapes(kind),
        ip: 0,
        op: 90,
        st: 0,
        bm: 0,
      },
    ],
    markers: [],
  };
}

export function ServiceLottie({ kind }: { kind: IconKind }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animation = lottie.loadAnimation({
      container: container.current,
      renderer: "svg",
      loop: true,
      autoplay: !reduceMotion,
      animationData: makeAnimation(kind) as never,
    });
    if (reduceMotion) animation.goToAndStop(0, true);
    return () => animation.destroy();
  }, [kind]);

  return <div className="service-lottie" ref={container} aria-hidden="true" />;
}
