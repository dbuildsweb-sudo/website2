"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`hdr${scrolled ? " solid" : ""}`}>
        <div className="wrap hdr-in">
          <a className="brand" href="#top" aria-label={`${site.name} — home`}>
            <span className="brand-name">{site.shortName}</span>
            <span className="brand-sub">{site.tagline}</span>
          </a>

          <nav className="nav" aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <a className="btn btn-sm" href="#booking">
            Book a Consultation
          </a>

          <button
            className="burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav
        id="mobileNav"
        className={`mobile-nav${menuOpen ? " open" : ""}`}
        aria-label="Mobile"
      >
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#faq" onClick={() => setMenuOpen(false)}>
          Questions
        </a>
        <a className="btn" href="#booking" onClick={() => setMenuOpen(false)}>
          Book a Consultation
        </a>
      </nav>
    </>
  );
}
