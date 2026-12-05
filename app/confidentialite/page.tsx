import type { Metadata } from "next";
import { clinic } from "@/lib/clinic";
import { policySections } from "./sections";
import "./privacy.css";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function PrivacyPage() {
  return (
    <article className="sec privacy-page" aria-labelledby="privacy-title">
      <header className="privacy-header">
        <h1 id="privacy-title" className="titre">Politique de <span>confidentialité</span></h1>
        <p>Protection des renseignements personnels à la Clinique RectoVerso.</p>
      </header>

      <div className="privacy-layout">
        <nav className="privacy-nav" aria-label="Sommaire de la politique">
          <ul>
            {policySections.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`}>{title}</a></li>
            ))}
            <li><a href="#coordonnees">Coordonnées</a></li>
          </ul>
        </nav>

        <div className="privacy-sections">
          {policySections.map(({ id, title, paragraphs }) => (
            <section key={id} id={id} aria-labelledby={`${id}-titre`}>
              <h2 id={`${id}-titre`}>{title}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <section id="coordonnees" className="privacy-contact" aria-labelledby="coordonnees-titre">
            <h2 id="coordonnees-titre">Coordonnées</h2>
            <p>
              Pour joindre la personne responsable de la protection des renseignements personnels,
              écrivez à <a href={`mailto:${clinic.email}`}>{clinic.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
