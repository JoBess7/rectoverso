import type { Metadata, Viewport } from "next";
import { Pied } from "./footer";
import { Tete } from "./header";
import "./globals.css";
import "./version-2.css";

export const metadata: Metadata = {
  title: { default: "RectoVerso", template: "%s | RectoVerso" },
  description:
    "La Clinique Recto Verso accompagne les enfants de 0 à 18 ans dans leur développement, à Québec et dans les environs.",
};

export const viewport: Viewport = { themeColor: "#fdfdfb" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-CA" data-scroll-behavior="smooth">
      <body className="rv3" suppressHydrationWarning>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <Tete />
        <main id="contenu">{children}</main>
        <Pied />
      </body>
    </html>
  );
}
