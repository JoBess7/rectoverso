import type { Metadata } from "next";
import Link from "next/link";
import { clinic, groups, locations, services, settings } from "@/lib/clinic";
import { professionalsOrdered as people } from "@/lib/team";
import { Tuiles, type Tuile } from "./tuiles";
import { Arrow, Cta, Kick, Titre, insecte, portrait } from "./ui";

export const metadata: Metadata = { title: "Clinique Recto Verso" };

const ERGOS = ["Laurie Thibeault", "Justine Bessette", "Magaly Desrochers", "Félix Lemelin", "Sophie Mercier"];
const ERGO_AVEC = "Laurie, Justine, Magaly, Félix ou Sophie";
const ERGO_DESC = "Développement moteur, sensoriel et de l’autonomie au quotidien.";

const tuiles: Tuile[] = [
  {
    obs: "Difficultés d’adaptation", svc: "psychoeducation", title: "Psychoéducation", ins: "escargot", ton: "encre",
    desc: "Développer les capacités d’adaptation de l’enfant pour soutenir son bien-être.",
    people: ["Jade Sheehy"], avec: "Jade",
    photo: "ecriture", pos: "58% 45%", alt: "Une intervenante et une jeune pendant une séance",
  },
  {
    obs: "Retard de langage", svc: "orthophonie", title: "Orthophonie", ins: "coccinelle", ton: "menthe",
    desc: "Communication, langage oral, lecture et écriture.",
    people: ["Stéphanie Thibodeau", "Béatrice Senneville"], avec: "Stéphanie ou Béatrice",
    photo: "langage", pos: "34% 30%", alt: "Une intervenante montre des cartes à une enfant",
  },
  {
    obs: "Troubles sensoriels", svc: "ergotherapie", title: "Ergothérapie", ins: "abeille", ton: "camomille",
    desc: ERGO_DESC, aussi: "le camp d’été spécialisé.", people: ERGOS, avec: ERGO_AVEC,
    photo: "sensoriel", pos: "40% 50%", alt: "Une enfant et une intervenante, les mains dans un bac de riz",
  },
  {
    obs: "Difficultés à l’écriture", svc: "ergotherapie", title: "Ergothérapie", ins: "abeille", ton: "lavande",
    desc: ERGO_DESC, aussi: "le groupe d’écriture RectoCalli.", people: ERGOS, avec: ERGO_AVEC,
    photo: "ecriture2", pos: "62% 40%", alt: "Une intervenante et une jeune écrivent à une table",
  },
  {
    obs: "Troubles de la coordination", svc: "ergotherapie", title: "Ergothérapie", ins: "abeille", ton: "blanc",
    desc: ERGO_DESC, aussi: "l’apprentissage du vélo, chaque été.", people: ERGOS, avec: ERGO_AVEC,
    photo: "coordination", pos: "56% 50%", alt: "Une ergothérapeute assise au sol avec une enfant",
  },
  {
    obs: "Défis de comportement", svc: "education-specialisee", title: "Éducation spécialisée", ins: "libellule", ton: "menthe",
    desc: "Développement global, comportement et coaching familial.",
    people: ["Marie-Eve Dessureault", "Julie Genest"], avec: "Marie-Eve ou Julie",
    photo: "comportement", pos: "50% 40%", alt: "Une intervenante et une jeune à une table",
  },
];

const insectes: Record<string, string> = {
  ergotherapie: "abeille", orthophonie: "coccinelle", "education-specialisee": "libellule", psychoeducation: "escargot",
};

const faq = [
  {
    q: "À quel âge peut-on consulter ?",
    a: `Nous accompagnons les jeunes de ${clinic.audience} et leur famille, de la petite enfance jusqu’à l’adolescence.`,
  },
  {
    q: "Je ne sais pas quel service choisir.",
    a: "C’est normal. Décrivez-nous ce que vous observez au quotidien : notre équipe vous oriente vers la bonne discipline, ou vers plusieurs.",
  },
  {
    q: "Où ont lieu les séances ?",
    a: `${settings.join(", ")}, dans la ${clinic.region}. Les interventions dans les milieux de vie se font avec l’autorisation préalable des personnes concernées.`,
  },
  {
    q: "Offrez-vous des activités de groupe ?",
    a: `Oui : ${groups.map((g) => g.title.toLowerCase()).join(", ")}.`,
  },
  {
    q: "Comment prendre rendez-vous ?",
    a: `En ligne en tout temps, par téléphone au ${clinic.phone} ou par courriel à ${clinic.email}.`,
  },
];

export default function Page() {
  return (
    <>
      <section className="hero" aria-labelledby="t-hero">
        <Kick>Clinique pédiatrique · {clinic.audience} · Québec</Kick>
        <h1 id="t-hero">
          Chaque défi <em>a son verso.</em>
        </h1>
        <div className="hero-pied">
          <p className="chapo">
            Ergothérapie, orthophonie, éducation spécialisée et psychoéducation. Quatre regards
            réunis sous un même toit pour accompagner votre enfant, à son rythme.
          </p>
          <div className="hero-actions">
            <Link className="btn hero-disciplines" href="/services">Nos quatre disciplines <Arrow /></Link>
            <a className="fleche" href={clinic.phoneHref}>{clinic.phone} <Arrow /></a>
          </div>
        </div>
        <div className="hero-insectes" aria-hidden="true">
          <span className="ins hero-coccinelle" style={insecte("coccinelle")} />
          <span className="ins hero-abeille" style={insecte("abeille")} />
        </div>
      </section>

      <section className="sec obs" aria-labelledby="t-obs">
        <div className="obs-haut">
          <div>
            <Kick n="01">Observer</Kick>
            <Titre id="t-obs" a="Qu’observez-vous" b="chez votre enfant ?" />
          </div>
          <p className="obs-aide">Au recto, ce que vous remarquez. Retournez la carte : au verso, ce qu’on fait.</p>
        </div>
        <Tuiles tuiles={tuiles} />
      </section>

      <section className="sec disc" aria-labelledby="t-disc">
        <div className="sec-tete">
          <Kick n="02">Accompagner</Kick>
          <Titre id="t-disc" a="Quatre disciplines," b="une seule équipe." />
        </div>
        <ol className="disc-liste">
          {services.map((s, i) => (
            <li key={s.id}>
              <Link className="disc-ligne" href={`/services#${s.id}`}>
                <span className="disc-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="disc-nom">{s.title}</span>
                <span className="disc-court">{s.short}</span>
                <span className="ins" style={insecte(insectes[s.id])} aria-hidden="true" />
                <span className="rond"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec eq sombre" aria-labelledby="t-eq">
        <div className="eq-haut">
          <div>
            <Kick n="03">Rencontrer</Kick>
            <Titre id="t-eq" a="Des visages," b="avant les diagnostics." />
          </div>
          <div className="eq-compte">
            <b>{people.length}</b>
            <span>spécialistes diplômés qui prennent le temps d’écouter.</span>
            <Link className="fleche" href="/equipe">Lire leurs parcours <Arrow /></Link>
          </div>
        </div>
        <ul className="eq-grille">
          {people.map((p) => (
            <li key={p.name}>
              <span className="ph" role="img" aria-label={p.name} style={{ backgroundImage: portrait(p.name) }} />
              <b>{p.name}</b>
              <small>{p.role}</small>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec lx" aria-labelledby="t-lx">
        <span className="ph lx-photo" role="img" aria-label="Une intervenante assise au sol avec une enfant, pendant une séance à la maison" style={{ backgroundImage: "var(--ph-coordination)" }} />
        <div className="lx-corps">
          <Kick n="04">Se déplacer</Kick>
          <Titre id="t-lx" a="À la clinique," b="et là où il grandit." />
          <ul className="pastilles">{settings.map((s) => <li key={s}>{s}</li>)}</ul>
          <ul className="lx-liste">
            {locations.map((l) => (
              <li key={l.name}>
                <a className="lx-ligne" href={l.map} target="_blank" rel="noreferrer">
                  <span>
                    <b>{l.name}</b>
                    {l.partner && <i>partenaire</i>}
                  </span>
                  <small>{l.address}, {l.city}</small>
                  <span className="rond"><Arrow /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec faq l2" aria-labelledby="t-faq">
        <div className="faq-tete">
          <Kick n="05">Se renseigner</Kick>
          <Titre id="t-faq" a="Questions" b="fréquentes." />
          <Link className="fleche" href="/contact">Une autre question ? <Arrow /></Link>
        </div>
        <div className="faq-liste">
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span className="plus" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Cta a="Un premier appel," b="sans engagement." />
    </>
  );
}
