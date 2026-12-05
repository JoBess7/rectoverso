"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { services } from "@/lib/clinic";
import { Arrow } from "../ui";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="c-form" onSubmit={handleSubmit}>
      <label>Votre nom<input name="name" autoComplete="name" required /></label>
      <label>Votre courriel<input name="email" type="email" autoComplete="email" required /></label>
      <label><span>Téléphone <i>(facultatif)</i></span><input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Service souhaité
        <select name="service" defaultValue="Question générale">
          <option>Question générale</option>
          {services.map((s) => <option key={s.id}>{s.title}</option>)}
          <option>Offres de groupes</option>
        </select>
      </label>
      <label className="large">Votre message<textarea name="message" rows={5} required /></label>
      <label>Préférence de contact
        <select name="preference" defaultValue="Par courriel">
          <option>Par courriel</option>
          <option>Par téléphone</option>
        </select>
      </label>
      <label className="contact-honeypot" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className="c-note">
        Merci de ne pas inclure de renseignements médicaux dans votre message.{" "}
        <Link href="/confidentialite">Politique de confidentialité</Link>
      </p>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : "Envoyer"} <Arrow />
      </button>
      <p className="c-statut" role="status" aria-live="polite">
        {status === "sent" && "Merci! Votre message a bien été envoyé. Nous vous répondrons sous peu."}
        {status === "error" && <>Le message n’a pas pu être envoyé. Écrivez-nous directement à <a href="mailto:info@cliniquerectoverso.ca">info@cliniquerectoverso.ca</a>.</>}
      </p>
    </form>
  );
}
