import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marvic Flow",
  description: "Gestion d'agence de communication",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
