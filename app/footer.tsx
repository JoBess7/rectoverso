import Link from "next/link";
import { clinic, locations } from "@/lib/clinic";
import { BookingButton } from "./ui";

export function Pied() {
  return (
    <footer className="pied sombre">
      <div className="pied-haut">
        <Link href="/" aria-label="Clinique RectoVerso, accueil">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pied-logo" src="/assets/version-2/logo-mint.svg" alt="Clinique RectoVerso" />
        </Link>
        <BookingButton />
      </div>
      <div className="pied-cols">
        <div>
          <h2>Naviguer</h2>
          <ul>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/equipe">Équipe</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2>Nous joindre</h2>
          <ul>
            <li><a href={clinic.phoneHref}>{clinic.phone}</a></li>
            <li><a href={`mailto:${clinic.email}`}>{clinic.email}</a></li>
          </ul>
        </div>
        <div>
          <h2>Clinique</h2>
          <p>{locations[0].address}<br />{locations[0].city} (Québec) {locations[0].postal}</p>
        </div>
      </div>
      <p className="pied-bas">
        <span>© {new Date().getFullYear()} {clinic.name}</span>
        <Link href="/confidentialite">Politique de confidentialité</Link>
        <span>Enfants de {clinic.audience}, {clinic.region}</span>
      </p>
    </footer>
  );
}
