import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "RectoVerso", template: "%s | RectoVerso" },
  themeColor: "#f6f5fc",
  description:
    "La Clinique Recto Verso accompagne les enfants de 0 à 18 ans dans leur développement, à Québec et dans les environs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-CA" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
