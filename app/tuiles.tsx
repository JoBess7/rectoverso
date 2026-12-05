"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Arrow, Flip, portrait } from "./ui";

export type Tuile = {
  obs: string; svc: string; title: string; ins: string; desc: string; aussi?: string;
  people: string[]; avec: string; photo: string; pos: string; alt: string; ton: string;
};

function Carte({ t, n }: { t: Tuile; n: number }) {
  const [verso, setVerso] = useState(false);
  return (
    <li className={`t-carte t-${t.ton}${verso ? " tourne" : ""}`}>
      <div className="t-in">
        <button type="button" className="t-face t-recto" inert={verso} onClick={() => setVerso(true)} aria-label={`${t.obs} : voir ce qu’on fait`}>
          <span className="t-haut">
            <span className="t-num">{String(n).padStart(2, "0")}</span>
            <span className="t-tag">Recto</span>
          </span>
          <span className="ins" style={{ "--i": `var(--in-${t.ins})` } as CSSProperties} aria-hidden="true" />
          <span className="t-mot">{t.obs}</span>
          <span className="t-tour" aria-hidden="true"><Flip /> Voir le verso</span>
        </button>
        <div className="t-face t-verso" inert={!verso}>
          <span className="ph t-photo" role="img" aria-label={t.alt} style={{ backgroundImage: `var(--ph-${t.photo})`, backgroundPosition: t.pos }} />
          <div className="t-corps">
            <span className="t-tag">Verso · ce qu’on fait</span>
            <h3>{t.title}</h3>
            <p className="t-desc">{t.desc}</p>
            {t.aussi && <p className="t-aussi">Aussi offert : {t.aussi}</p>}
            <div className="t-equipe">
              <div className="f-vis">
                {t.people.map((p) => <span key={p} style={{ backgroundImage: portrait(p) }} />)}
              </div>
              <span>{t.avec}</span>
            </div>
            <div className="t-bas">
              <Link className="fleche" href={`/services#${t.svc}`}>Voir le service <Arrow /></Link>
              <button type="button" className="t-retour" onClick={() => setVerso(false)} aria-label={`Retourner la carte « ${t.obs} »`}>
                <Flip />
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Tuiles({ tuiles }: { tuiles: Tuile[] }) {
  return (
    <ul className="t-rangee">
      {tuiles.map((t, i) => <Carte key={t.obs} t={t} n={i + 1} />)}
    </ul>
  );
}
