const MAX_LENGTHS = { name: 120, email: 200, phone: 40, preference: 40, service: 80, message: 5000 } as const;
type Field = keyof typeof MAX_LENGTHS;

function readField(data: Record<string, unknown>, field: Field) {
  const value = data[field];
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTHS[field]) : "";
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? "info@cliniquerectoverso.ca";

  if (!apiKey || !from) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field, people never see it.
  if (typeof data.website === "string" && data.website !== "") {
    return Response.json({ ok: true });
  }

  const fields = Object.fromEntries((Object.keys(MAX_LENGTHS) as Field[]).map((field) => [field, readField(data, field)])) as Record<Field, string>;

  if (!fields.name || !fields.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const text = [
    `Nom : ${fields.name}`,
    `Courriel : ${fields.email}`,
    `Téléphone : ${fields.phone || "Non indiqué"}`,
    `Préférence de contact : ${fields.preference}`,
    `Service : ${fields.service}`,
    "",
    "Message :",
    fields.message,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: fields.email,
      subject: `Demande d’information — ${fields.service} — ${fields.name}`,
      text,
    }),
  });

  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
