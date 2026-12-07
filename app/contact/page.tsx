import type { Metadata } from "next";
import { clinic, locations } from "@/lib/clinic";
import { Arrow, PageTop, Titre } from "../ui";
import { ContactForm } from "../components/contact-form";

export const metadata: Metadata = { title: "Nous joindre | Clinique Recto Verso" };

const methodes = [
  { titre: "Appelez-nous", valeur: clinic.phone, href: clinic.phoneHref, bas: "Appeler" },
  { titre: "Écrivez-nous", valeur: clinic.email, href: `mailto:${clinic.email}`, bas: "Écrire" },
  { titre: "Réservez en ligne", valeur: "Choisissez un moment qui vous convient.", href: clinic.booking, bas: "Prendre rendez-vous", ext: true },
];

export default function Page() {
  return (
    <>
      <PageTop kicker="Contact" a="Nous joindre," b="tout simplement.">
        <p>Une question sur nos services ou sur la première étape ? Notre équipe est là pour vous répondre.</p>
      </PageTop>

      <section className="sec sans-haut" aria-label="Moyens de nous joindre">
        <ul className="l2-grille c-methodes">
          <li className="l2-vue">
            <span className="ph" role="img" aria-label="Une intervenante montre des cartes à une enfant" style={{ backgroundImage: "var(--ph-langage)", backgroundPosition: "34% 30%" }} />
          </li>
          {methodes.map((m) => (
            <li key={m.titre}>
              <a className="lieu" href={m.href} {...(m.ext ? { target: "_blank", rel: "noreferrer" } : {})}>
                <h3>{m.titre}</h3>
                <p>{m.valeur}</p>
                <span className="lieu-bas">{m.bas} <span className="lieu-rond"><Arrow /></span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec l2" id="adresses" aria-labelledby="t-lieux">
        <div className="l2-haut">
          <Titre id="t-lieux" a="À la clinique," b="et là où il grandit." />
          <p className="texte">
            Les services sont aussi offerts à domicile, en garderie ou à l’école dans la {clinic.region}, avec
            l’autorisation préalable des milieux concernés.
          </p>
        </div>
        <ul className="l2-grille">
          <li className="l2-vue">
            <span className="ph" role="img" aria-label="Une intervenante assise au sol avec une enfant, pendant une séance à la maison" style={{ backgroundImage: "var(--ph-coordination)" }} />
          </li>
          {locations.map((l) => (
            <li key={l.name}>
              <a className="lieu" href={l.map} target="_blank" rel="noreferrer">
                <h3>{l.name}{l.partner && <i>partenaire</i>}</h3>
                <p>{l.address}<br />{l.city} (Québec){"postal" in l ? ` ${l.postal}` : ""}</p>
                <span className="lieu-bas">Carte <span className="lieu-rond"><Arrow /></span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec c-form-sec" aria-labelledby="t-form">
        <div>
          <Titre id="t-form" a="Comment pouvons-nous" b="vous aider ?" />
          <ContactForm />
        </div>
        <aside className="c-aside">
          <p className="etiq"><b>Carrières</b></p>
          <h2>Vous souhaitez vous joindre à nous&nbsp;?</h2>
          <p>Faites-nous parvenir votre curriculum vitæ par courriel.</p>
          <a className="fleche" href={`mailto:${clinic.email}?subject=Candidature%20spontan%C3%A9e`}>Envoyer mon CV <Arrow /></a>
        </aside>
      </section>
    </>
  );
}
