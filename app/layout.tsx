import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KoTec – Kollmann Fahrzeugeinrichtungen | Wermelskirchen",
  description:
    "Markenunabhängig geplante Fahrzeugeinrichtungen mit hochwertigen Systemen, unter anderem von Modul-System und Sortimo – von KoTec in Wermelskirchen.",
  keywords: [
    "Fahrzeugeinrichtungen",
    "Fahrzeugausbau",
    "Nutzfahrzeugeinrichtung",
    "markenunabhängige Fahrzeugeinrichtung",
    "Flottenmanagement",
    "Laderaumverkleidung",
    "Ladungssicherung",
    "Be- und Entlüftung Nutzfahrzeug",
    "mobile Werkstatt",
    "GGVS Schulung",
    "UVV gemäß DGUV",
    "KoTec Wermelskirchen",
    "Modul-System Fahrzeugeinrichtung",
    "Sortimo Fahrzeugeinrichtung",
  ],
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
