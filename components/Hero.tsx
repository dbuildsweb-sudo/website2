import Reveal from "./Reveal";
import { HeroStem } from "./Botanicals";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <Reveal as="p" className="eyebrow" immediate>
            Baton Rouge, Louisiana · Est. on Highland Road
          </Reveal>

          <Reveal as="h1" delay={1} immediate>
            Simple
            <br />
            <em>elegance,</em>
            <br />
            arranged.
          </Reveal>

          <Reveal as="p" className="lede hero-lede" delay={2} immediate>
            {site.shortName} is a floral design and decorative studio serving
            Baton Rouge and the surrounding parishes. We compose flowers,
            foliage and finishing details for weddings, gatherings, gifts and
            the rooms you live in every day.
          </Reveal>

          <Reveal className="hero-cta" delay={3} immediate>
            <a className="btn" href="#booking">
              Book a Consultation
            </a>
            <a className="btn btn-ghost" href={site.phone.href}>
              {site.phone.display}
            </a>
          </Reveal>

          <Reveal className="hero-meta" delay={4} immediate>
            <div>
              Studio<strong>{site.address.street}</strong>
            </div>
            <div>
              Weekdays<strong>9:00 AM – 5:00 PM</strong>
            </div>
            <div>
              Disciplines<strong>Floral Design &amp; Home Decor</strong>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-art" delay={2} immediate aria-hidden="true">
          <HeroStem />
        </Reveal>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
