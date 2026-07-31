import { NextResponse } from "next/server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

type BookingRequest = {
  service: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  eventDate?: string;
  budget?: string;
  venue?: string;
  meeting?: string;
  notes?: string;
};

const MAX_LEN = 2000;
const clean = (v: unknown) =>
  typeof v === "string" ? v.trim().slice(0, MAX_LEN) : "";

function validate(body: Partial<BookingRequest>) {
  const errors: string[] = [];
  if (!clean(body.service)) errors.push("service");
  if (!clean(body.date)) errors.push("date");
  if (!clean(body.time)) errors.push("time");
  if (clean(body.name).length < 2) errors.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean(body.email))) errors.push("email");
  if (clean(body.phone).replace(/\D/g, "").length < 7) errors.push("phone");
  return errors;
}

function asText(b: BookingRequest) {
  return [
    `New consultation request — ${site.name}`,
    "",
    `Service:       ${b.service}`,
    `Consultation:  ${b.date} at ${b.time}`,
    `Held:          ${b.meeting || "—"}`,
    "",
    `Name:          ${b.name}`,
    `Email:         ${b.email}`,
    `Phone:         ${b.phone}`,
    "",
    `Event date:    ${b.eventDate || "—"}`,
    `Budget:        ${b.budget || "To discuss"}`,
    `Venue / area:  ${b.venue || "—"}`,
    "",
    "Notes:",
    b.notes || "—",
  ].join("\n");
}

/**
 * Receives a consultation request.
 *
 * Delivery is configured with environment variables — with none set the
 * request is still accepted and logged, so the site works out of the box:
 *   BOOKING_WEBHOOK_URL  POST the booking as JSON (Zapier, Make, n8n, Slack)
 *   RESEND_API_KEY       email the studio via Resend
 *   BOOKING_TO_EMAIL     recipient (defaults to the studio address)
 */
export async function POST(request: Request) {
  let body: Partial<BookingRequest>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const errors = validate(body);
  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid fields", fields: errors },
      { status: 400 },
    );
  }

  const booking: BookingRequest = {
    service: clean(body.service),
    date: clean(body.date),
    time: clean(body.time),
    name: clean(body.name),
    email: clean(body.email),
    phone: clean(body.phone),
    eventDate: clean(body.eventDate),
    budget: clean(body.budget),
    venue: clean(body.venue),
    meeting: clean(body.meeting),
    notes: clean(body.notes),
  };

  const receivedAt = new Date().toISOString();
  console.info("[booking]", receivedAt, JSON.stringify(booking));

  const webhook = process.env.BOOKING_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL || site.email;

  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...booking, receivedAt }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    }

    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Bookings <bookings@${new URL(site.url).hostname}>`,
          to: [to],
          reply_to: booking.email,
          subject: `Consultation request — ${booking.service} — ${booking.date} ${booking.time}`,
          text: asText(booking),
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    }
  } catch (err) {
    // The request is logged above, so a delivery outage is not lost — but the
    // visitor should be told to call rather than shown a false confirmation.
    console.error("[booking] delivery failed", err);
    return NextResponse.json(
      { ok: false, error: "Delivery failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, receivedAt });
}
