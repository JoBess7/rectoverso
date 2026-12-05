"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookingButton } from "./ui";

const links = [
  { href: "/services", label: "Services" },
  { href: "/equipe", label: "Équipe" },
  { href: "/contact", label: "Contact" },
];

export function Tete() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="tete">
      <Link className="tete-logo" href="/" aria-label="Clinique RectoVerso, accueil">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo" src="/assets/version-2/logo-ink.svg" alt="Clinique RectoVerso" />
      </Link>
      <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        <span className="sr">{open ? "Fermer le menu" : "Menu"}</span>
        <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 6h14M2 12h14" />}
        </svg>
      </button>
      <nav className={`nav${open ? " ouvert" : ""}`} id="nav" aria-label="Navigation principale">
        {links.map((l) => (
          <Link key={l.href} className="lien" href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
        <BookingButton />
      </nav>
    </header>
  );
}
