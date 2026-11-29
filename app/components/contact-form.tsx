"use client";

import { useState, type FormEvent } from "react";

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
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <p className="section-index">Écrivez-nous</p>
        <h2>Comment pouvons-nous<br /><span>vous aider?</span></h2>
      </div>
      <div className="contact-form-fields">
        <label>Votre nom<input name="name" autoComplete="name" required /></label>
        <label>Votre courriel<input name="email" type="email" autoComplete="email" required /></label>
        <label><span className="contact-label">Téléphone <span>(facultatif)</span></span><input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Service souhaité
          <select name="service" defaultValue="Question générale">
            <option>Question générale</option>
            <option>Ergothérapie</option>
            <option>Orthophonie</option>
            <option>Éducation spécialisée</option>
            <option>Psychoéducation</option>
            <option>Offres de groupes</option>
          </select>
        </label>
        <label className="contact-form-wide">Votre message<textarea name="message" rows={5} required /></label>
        <label>Préférence de contact
          <select name="preference" defaultValue="Par courriel">
            <option>Par courriel</option>
            <option>Par téléphone</option>
          </select>
        </label>
      </div>
      <label className="contact-honeypot" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className="contact-privacy-note">Merci de ne pas inclure de renseignements médicaux dans votre message.</p>
      <button className="button button-dark" type="submit" disabled={status === "sending"}>{status === "sending" ? "Envoi en cours…" : "Envoyer"} <span aria-hidden="true">↗</span></button>
      <p className="contact-form-status" role="status" aria-live="polite">
        {status === "sent" && "Merci! Votre message a bien été envoyé. Nous vous répondrons sous peu."}
        {status === "error" && <>Le message n’a pas pu être envoyé. Écrivez-nous directement à <a href="mailto:info@cliniquerectoverso.ca">info@cliniquerectoverso.ca</a>.</>}
      </p>
    </form>
  );
}
