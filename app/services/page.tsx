import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { clinic, groups, services, settings } from "@/lib/clinic";
import { Arrow, BookingButton, Cta, PageTop, Titre, portrait } from "../ui";
import Link from "next/link";

export const metadata: Metadata = { title: "Nos services | Clinique Recto Verso" };

const extra: Record<string, { photo: string; pos: string; alt: string; ins: string; people: string[]; avec: string; style: string }> = {
  ergotherapie: {
    photo: "coordination", pos: "56% 50%", alt: "Une ergothérapeute assise au sol avec une enfant", ins: "abeille",
    people: ["Laurie Thibeault", "Justine Bessette", "Magaly Desrochers", "Félix Lemelin", "Sophie Mercier"],
    avec: "Avec Laurie, Justine, Magaly, Félix ou Sophie, ergothérapeutes.", style: "--fc:var(--lavender)",
  },
  orthophonie: {
    photo: "langage", pos: "34% 30%", alt: "Une intervenante montre des cartes à une enfant", ins: "coccinelle",
    people: ["Stéphanie Thibodeau", "Béatrice Senneville"], avec: "Avec Stéphanie ou Béatrice, orthophonistes.",
    style: "--fc:var(--mint-pale)",
  },
  "education-specialisee": {
    photo: "comportement", pos: "50% 40%", alt: "Une intervenante et une jeune à une table", ins: "libellule",
    people: ["Marie-Eve Dessureault", "Julie Genest"], avec: "Avec Marie-Eve ou Julie, éducatrices spécialisées.",
    style: "--fc:var(--camomile-pale)",
  },
  psychoeducation: {
    photo: "sensoriel", pos: "40% 50%", alt: "Une enfant et une intervenante, les mains dans un bac de riz", ins: "escargot",
    people: ["Jade Sheehy"], avec: "Avec Jade, psychoéducatrice.",
    style: "--fc:var(--ink);--ft:var(--mint-pale);--pl:#cafce040",
  },
};

const vars = (s: string) => Object.fromEntries(s.split(";").map((d) => d.split(":"))) as CSSProperties;

export default function Page() {
  return (
    <>
      <PageTop kicker="Services" a="Un soutien adapté" b="à son quotidien.">
        <p>
          Des thérapeutes dévoués qui prennent le temps. Des séances adaptées au rythme de votre enfant. Un accompagnement
          qui fait la différence.
        </p>
      </PageTop>

      <section className="sec sans-haut" aria-label="Services professionnels">
        <div className="s-liste">
          {services.map((svc, i) => {
            const x = extra[svc.id];
            const dark = svc.id === "psychoeducation";
            return (
              <article key={svc.id} id={svc.id} className={`s-carte${dark ? " sombre" : ""}`} style={vars(x.style)}>
                <span className="ph" role="img" aria-label={x.alt} style={{ backgroundImage: `var(--ph-${x.photo})`, backgroundPosition: x.pos }} />
                <div className="s-corps">
                  <span className="ins" style={{ "--i": `var(--in-${x.ins})` } as CSSProperties} />
                  <span className="s-num">{String(i + 1).padStart(2, "0")} · {svc.short}</span>
                  <h2>{svc.title}</h2>
                  <p>{svc.summary}</p>
                  <p className="s-ex"><b>Exemples de besoins</b>{svc.examples}</p>
                  <div className="s-equipe">
                    <div className="f-vis">
                      {x.people.map((p) => <span key={p} style={{ backgroundImage: portrait(p) }} />)}
                    </div>
                    <span>{x.avec}</span>
                  </div>
                  <div className="s-bas">
                    <BookingButton />
                    <Link className="fleche" href={`/equipe#${svc.id}`}>Voir l’équipe <Arrow /></Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sec l2" id="groupes" aria-labelledby="t-groupes">
        <div className="l2-haut">
          <Titre id="t-groupes" a="Des groupes" b="pour progresser à plusieurs." />
          <p className="texte">
            Des activités en petit groupe pour apprendre, pratiquer et progresser dans un environnement encourageant.
          </p>
        </div>
        <ol className="g-grille">
          {groups.map((g) => (
            <li key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec" aria-labelledby="t-milieux">
        <div className="m-bloc">
          <span className="ph" role="img" aria-label="Une intervenante et une jeune écrivent à une table" style={{ backgroundImage: "var(--ph-ecriture2)", backgroundPosition: "62% 40%" }} />
          <div>
            <Titre id="t-milieux" a="En clinique," b="mais pas seulement." />
            <p className="texte">
              Les services sont offerts en clinique, à domicile, en garderie ou à l’école dans la {clinic.region}. Les
              interventions dans les milieux de vie sont faites avec l’autorisation préalable des personnes concernées.
            </p>
            <ul className="puces">{settings.map((s) => <li key={s}>{s}</li>)}</ul>
            <Link className="fleche" href="/contact">Poser une question <Arrow /></Link>
          </div>
        </div>
      </section>

      <Cta a="Une question sur" b="la bonne discipline ?" />
    </>
  );
}
