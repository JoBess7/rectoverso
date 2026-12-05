import Link from "next/link";
import type { CSSProperties } from "react";
import { clinic } from "@/lib/clinic";

export const slug = (name: string) =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, "-");

/** Portrait CSS variable defined in v3.css (e.g. --p-laurie-thibeault). */
export const portrait = (name: string) => `var(--p-${slug(name)})`;

export function Arrow() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
    </svg>
  );
}

export function Flip() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 6.5A5.5 5.5 0 0 0 3.3 4.6M2.5 2v3h3M2.5 9.5a5.5 5.5 0 0 0 10.2 1.9M13.5 14v-3h-3" />
    </svg>
  );
}

export function BookingButton({ className = "btn" }: { className?: string }) {
  return (
    <a className={className} href={clinic.booking} target="_blank" rel="noreferrer">
      Prendre rendez-vous <Arrow />
    </a>
  );
}

/** Two-line serif title: first line plain, second line italic sarcelle. */
export function Titre({ id, a, b, as: Tag = "h2" }: { id?: string; a: string; b: string; as?: "h1" | "h2" }) {
  return (
    <Tag className="titre" id={id}>
      {a} <span>{b}</span>
    </Tag>
  );
}

export function PageTop({ kicker, a, b, children }: { kicker: string; a: string; b: string; children: React.ReactNode }) {
  return (
    <section className="sec p-haut">
      <p className="etiq"><b>{kicker}</b></p>
      <h1>
        {a} <span>{b}</span>
      </h1>
      <div className="p-haut-texte">{children}</div>
    </section>
  );
}

export function Cta({ a, b }: { a: string; b: string }) {
  return (
    <section className="sec sombre p-cta" aria-label="Prendre rendez-vous">
      <Titre a={a} b={b} />
      <div className="p-cta-actions">
        <BookingButton />
        <Link className="fleche" href="/contact">
          Nous écrire <Arrow />
        </Link>
      </div>
    </section>
  );
}

export const insecte = (name: string) => ({ "--i": `var(--in-${name})` }) as CSSProperties;

/** Small numbered section label, e.g. "01 Observer". */
export function Kick({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <p className="kick">
      {n && <span>{n}</span>}
      {children}
    </p>
  );
}
