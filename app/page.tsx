import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Booking from "@/components/Booking";
import Visit from "@/components/Visit";
import Faq from "@/components/Faq";
import {
  About,
  Collections,
  CtaBand,
  Footer,
  Process,
  Quote,
  Services,
  Strip,
} from "@/components/Sections";
import { hours, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: site.name,
  description: site.description,
  slogan: site.slogan,
  url: site.url,
  telephone: site.phone.e164,
  priceRange: site.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.streetRaw,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: [...site.areaServed],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.filter((h) => h.open !== null).map((h) => h.day),
      opens: "09:00",
      closes: "17:00",
    },
  ],
  knowsAbout: [
    "Wedding florals",
    "Event installations",
    "Sympathy tributes",
    "Home decor",
    "Floral subscriptions",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <Strip />
        <About />
        <Services />
        <Collections />
        <Process />
        <Quote />
        <Booking />
        <Visit />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
