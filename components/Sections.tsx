import Reveal from "./Reveal";
import { CollectionArt, StudioVase } from "./Botanicals";
import { collections, process, services, site } from "@/lib/site";

const STRIP_ITEMS = [
  "Wedding Florals",
  "Event Installations",
  "Everyday Arrangements",
  "Sympathy Tributes",
  "Home Decor",
  "Seasonal Styling",
  "Corporate Accounts",
];

export function Strip() {
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <Reveal className="about-art" aria-hidden="true">
          <StudioVase />
        </Reveal>

        <div>
          <Reveal as="p" className="eyebrow">
            The Studio
          </Reveal>
          <Reveal as="h2" delay={1}>
            Flowers chosen with restraint,
            <br />
            arranged with intent.
          </Reveal>
          <Reveal as="p" className="lede" delay={1}>
            {site.name} works in a considered, uncluttered style — strong stems,
            generous negative space, and a palette drawn from the season rather
            than forced on it. Nothing is padded out. Every element in an
            arrangement is there because it earns its place.
          </Reveal>
          <Reveal as="p" className="muted" delay={2}>
            Our studio on Highland Road serves clients across Baton Rouge,
            Prairieville, Zachary, Denham Springs and Gonzales. We work by
            consultation rather than volume: a smaller number of commissions,
            each planned in detail, sourced fresh, and delivered or installed by
            the people who designed it. Alongside florals, our decorative
            service extends the same eye to interiors — vessels, greenery,
            mantels, tablescapes and seasonal changes for homes and businesses
            that want a room to feel finished.
          </Reveal>

          <div className="pillars">
            <Reveal className="pillar">
              <h4>Seasonal Sourcing</h4>
              <p>
                Stems selected weekly from growers and wholesale markets — what
                is genuinely at its best, not what is merely available.
              </p>
            </Reveal>
            <Reveal className="pillar" delay={1}>
              <h4>Designed to Brief</h4>
              <p>
                Every commission begins with a conversation about the room, the
                light, the occasion and the budget it has to live within.
              </p>
            </Reveal>
            <Reveal className="pillar" delay={2}>
              <h4>Delivered &amp; Installed</h4>
              <p>
                Hand delivery across greater Baton Rouge, with on-site setup,
                styling and post-event breakdown for larger work.
              </p>
            </Reveal>
            <Reveal className="pillar" delay={3}>
              <h4>Decorative Beyond Flowers</h4>
              <p>
                Vessels, foliage, candlelight, linens and permanent botanicals —
                the finishing layer most florists leave to someone else.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section section-dark" id="services">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="eyebrow">
            Services
          </Reveal>
          <Reveal as="h2" delay={1}>
            What we&rsquo;re commissioned for.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            Six ways to work with the studio. Every figure below is a starting
            point — final pricing follows the consultation, once scale, stem
            selection and installation needs are settled.
          </Reveal>
        </div>

        <div className="svc-list">
          {services.map((s) => (
            <Reveal as="article" className="svc" key={s.num}>
              <div className="svc-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="svc-from">{s.from}</div>
            </Reveal>
          ))}
        </div>

        <p className="svc-note">
          Weekday delivery throughout greater Baton Rouge. Same-day orders are
          accepted when placed before 1:00 PM, subject to studio capacity.
        </p>
      </div>
    </section>
  );
}

export function Collections() {
  return (
    <section className="section" id="collections">
      <div className="wrap">
        <div className="head center">
          <Reveal as="p" className="eyebrow center">
            Collections
          </Reveal>
          <Reveal as="h2" delay={1}>
            Four standing directions.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            Most clients begin with one of these and let us build outward from
            it. Each is a design language, not a fixed recipe — the stems change
            with the season.
          </Reveal>
        </div>

        <div className="coll-grid">
          {collections.map((c, i) => (
            <Reveal
              as="article"
              className="coll"
              key={c.title}
              delay={(i % 4) as 0 | 1 | 2 | 3}
            >
              <div className="coll-art" aria-hidden="true">
                <CollectionArt index={i} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <ul>
                {c.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section section-tint" id="process">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="eyebrow">
            How It Works
          </Reveal>
          <Reveal as="h2" delay={1}>
            Four steps, start to finish.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            Consultations are complimentary and run about forty-five minutes, in
            the studio or by phone.
          </Reveal>
        </div>

        <Reveal className="steps">
          {process.map((p) => (
            <div className="step" key={p.num}>
              <span className="step-n">{p.num}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Quote() {
  return (
    <section className="section section-line">
      <div className="wrap quote">
        <Reveal as="blockquote">
          &ldquo;Take the extra stem out. If the arrangement still holds, it
          never belonged there.&rdquo;
        </Reveal>
        <Reveal as="cite" delay={1}>
          The Studio Rule — {site.shortName}
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="section section-dark band">
      <div className="wrap">
        <Reveal as="p" className="eyebrow center">
          {site.name}
        </Reveal>
        <Reveal as="h2" delay={1}>
          Whatever the occasion asks for,
          <br />
          let&rsquo;s design it properly.
        </Reveal>
        <Reveal className="btn-row" delay={2}>
          <a className="btn btn-light" href="#booking">
            Book a Consultation
          </a>
          <a className="btn btn-outline-light" href={site.phone.href}>
            Call {site.phone.display}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <div className="brand">
              <span className="brand-name">{site.shortName}</span>
              <span className="brand-sub">{site.tagline}</span>
            </div>
            <p>
              Floral design and decorative styling in Baton Rouge, Louisiana.
              Simple elegance, arranged with intent.
            </p>
          </div>

          <div>
            <h5>Services</h5>
            <ul>
              {services.map((s) => (
                <li key={s.num}>
                  <a href="#services">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5>Studio</h5>
            <ul>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#collections">Collections</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#faq">Questions</a>
              </li>
              <li>
                <a href="#booking">Book</a>
              </li>
            </ul>
          </div>

          <div>
            <h5>Visit</h5>
            <ul>
              <li>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}
              </li>
              <li>
                <a href={site.phone.href}>{site.phone.display}</a>
              </li>
              <li>Mon – Fri · 9:00 AM – 5:00 PM</li>
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ftr-btm">
          <span>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>Baton Rouge, Louisiana</span>
        </div>
      </div>
    </footer>
  );
}
