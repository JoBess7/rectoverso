import type { Metadata } from "next";
import { professionalsOrdered as people } from "@/lib/team";
import { Cta, PageTop } from "../ui";
import { Carte } from "./carte";

export const metadata: Metadata = { title: "Notre équipe | Clinique Recto Verso" };

const groupes = [
  { id: "coordination", a: "Coordination et direction", b: "", test: (r: string) => /coordonnatrice|propriétaire/i.test(r) },
  { id: "ergotherapie", a: "Ergothérapie", b: "", test: (r: string) => /^ergothérapeute$/i.test(r) },
  { id: "orthophonie", a: "Orthophonie", b: "", test: (r: string) => /orthophoniste/i.test(r) },
  { id: "education-specialisee", a: "Éducation spécialisée", b: "", test: (r: string) => /^éducatrice/i.test(r) },
  { id: "psychoeducation", a: "Psychoéducation", b: "", test: (r: string) => /psychoéducat/i.test(r) },
];

export default function Page() {
  return (
    <>
      <PageTop kicker="Équipe" a="Une équipe" b="qui prend le temps.">
        <p>
          Des professionnelles et professionnels diplômés, qui prennent le temps d’écouter et de créer un chemin adapté à
          chaque enfant.
        </p>
      </PageTop>

      <nav className="q-nav" aria-label="Disciplines">
        {groupes.map((g) => <a key={g.id} href={`#${g.id}`}>{g.a}</a>)}
      </nav>

      {groupes.map((g) => {
        const membres = people.filter((p) => g.test(p.role));
        return (
          <section key={g.id} id={g.id} className="sec q-groupe" aria-labelledby={`t-${g.id}`}>
            <h2 className="titre" id={`t-${g.id}`}>
              {g.a} <small>{membres.length} {membres.length > 1 ? "spécialistes" : "spécialiste"}</small>
            </h2>
            <ul className="q-grille">
              {membres.map((p) => (
                <Carte key={p.name} p={p} />
              ))}
            </ul>
          </section>
        );
      })}

      <Cta a="Envie de les rencontrer ?" b="On commence par un appel." />
    </>
  );
}
