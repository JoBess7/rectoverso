"use client";

import { useState } from "react";
import type { Professional } from "@/lib/team";
import { portrait } from "../ui";

export function Carte({ p }: { p: Professional }) {
  const [verso, setVerso] = useState(false);
  return (
    <li className={`q-carte${verso ? " tourne" : ""}`}>
      <div className="q-in">
        <button type="button" className="q-face q-recto" inert={verso} onClick={() => setVerso(true)} aria-label={`${p.name}, ${p.role} : lire son parcours`}>
          <span className="ph" style={{ backgroundImage: portrait(p.name) }} />
          <span className="q-txt">
            <b>{p.name}</b>
            <small>{p.role}</small>
          </span>
          <span className="q-tour" aria-hidden="true">Parcours <i>↻</i></span>
        </button>
        <div className="q-face q-verso" inert={!verso}>
          <b>{p.name}</b>
          <small>{p.role}</small>
          <p>{p.fullBio ?? p.bio}</p>
          <div className="q-pied">
            {p.email && <a href={`mailto:${p.email}`}>Écrire</a>}
            <button type="button" onClick={() => setVerso(false)}>Retour <i aria-hidden="true">↺</i></button>
          </div>
        </div>
      </div>
    </li>
  );
}
