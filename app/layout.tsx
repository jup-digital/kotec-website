import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KoTec | Individuelle Fahrzeugeinrichtungen",
  description: "Passgenaue Fahrzeugeinrichtungen, modulare Systeme und individuelle Lösungen für mobile Arbeitswelten.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,100..900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
