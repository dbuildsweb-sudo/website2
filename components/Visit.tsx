"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { hours, site } from "@/lib/site";

type Status = { text: string; open: boolean; dow: number } | null;

export default function Visit() {
  // Computed after mount only — the server has no idea what time it is
  // where the visitor is, and rendering it on both sides would mismatch.
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => {
    const now = new Date();
    const dow = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    const today = hours.find((h) => h.dow === dow);
    const isOpen =
      !!today?.open && !!today?.close && mins >= today.open && mins < today.close;

    setStatus({
      dow,
      open: isOpen,
      text: isOpen
        ? "Open now · closes 5:00 PM"
        : dow === 0 || dow === 6
          ? "Closed today · weekends by appointment"
          : "Closed now · opens 9:00 AM",
    });
  }, []);

  return (
    <section className="section" id="visit">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="eyebrow">
            Visit &amp; Contact
          </Reveal>
          <Reveal as="h2" delay={1}>
            Find the studio.
          </Reveal>
        </div>

        <div className="visit-grid">
          <Reveal>
            <div className={`status${status && !status.open ? " shut" : ""}`}>
              <i />
              <span>{status ? status.text : "Studio hours"}</span>
            </div>

            <ul className="hours-list">
              {hours.map((h) => (
                <li
                  key={h.day}
                  className={[
                    h.open === null ? "closed" : "",
                    status?.dow === h.dow ? "now" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span>{h.day}</span>
                  <span>{h.label}</span>
                </li>
              ))}
            </ul>

            <p className="muted" style={{ marginTop: 22, fontSize: "0.92rem" }}>
              Weddings and installations are serviced on weekends year-round;
              the hours above are for walk-in and consultation visits to the
              studio.
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className="contact-list">
              <div className="contact-item">
                <span>Studio Address</span>
                <strong>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}{" "}
                  {site.address.postalCode}
                </strong>
                <br />
                <a
                  className="link-u"
                  style={{ marginTop: 12 }}
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </div>

              <div className="contact-item">
                <span>Telephone</span>
                <strong>
                  <a href={site.phone.href}>{site.phone.display}</a>
                </strong>
              </div>

              <div className="contact-item">
                <span>Consultations</span>
                <strong>
                  <a href="#booking">Book online in under a minute</a>
                </strong>
              </div>

              <div className="contact-item">
                <span>Service Area</span>
                <strong>
                  {site.areaServed.slice(0, 3).join(", ")},
                  <br />
                  {site.areaServed.slice(3).join(", ")}
                </strong>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
