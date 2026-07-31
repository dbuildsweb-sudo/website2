/**
 * Single source of truth for business details and site copy.
 * Update the studio's real figures here — everything on the site reads from it.
 */

export const site = {
  name: "Peregrin's Florist & Decorative Service",
  shortName: "Peregrin's",
  tagline: "Florist & Decorative",
  slogan: "Simple elegance",
  description:
    "Peregrin's Florist & Decorative Service is a Baton Rouge floral design and home decor studio on Highland Road. Weddings, events, everyday florals, sympathy tributes and interior styling — by consultation.",
  url: "https://peregrinsflorist.com",
  email: "hello@peregrinsflorist.com",
  phone: {
    display: "(225) 761-0888",
    href: "tel:+12257610888",
    e164: "+1-225-761-0888",
  },
  address: {
    street: "8883 Highland Rd, Unit D",
    streetRaw: "8883 Highland Rd Unit D",
    city: "Baton Rouge",
    region: "LA",
    postalCode: "70808",
    country: "US",
  },
  mapsUrl:
    "https://maps.google.com/?q=8883+Highland+Rd+Unit+D,+Baton+Rouge,+LA+70808",
  priceRange: "$$$$",
  areaServed: [
    "Baton Rouge",
    "Prairieville",
    "Zachary",
    "Denham Springs",
    "Gonzales",
    "St. Francisville",
  ],
} as const;

/** Studio hours. `open`/`close` are minutes from midnight; null = closed. */
export const hours = [
  { day: "Monday", dow: 1, label: "9:00 AM – 5:00 PM", open: 540, close: 1020 },
  { day: "Tuesday", dow: 2, label: "9:00 AM – 5:00 PM", open: 540, close: 1020 },
  { day: "Wednesday", dow: 3, label: "9:00 AM – 5:00 PM", open: 540, close: 1020 },
  { day: "Thursday", dow: 4, label: "9:00 AM – 5:00 PM", open: 540, close: 1020 },
  { day: "Friday", dow: 5, label: "9:00 AM – 5:00 PM", open: 540, close: 1020 },
  { day: "Saturday", dow: 6, label: "By appointment", open: null, close: null },
  { day: "Sunday", dow: 0, label: "Closed", open: null, close: null },
] as const;

export const services = [
  {
    num: "01",
    title: "Weddings",
    body: "Bridal and bridesmaid bouquets, boutonnières, ceremony structures, aisle and altar work, reception centerpieces, and full-venue installation with breakdown the same night.",
    from: "From $2,800",
  },
  {
    num: "02",
    title: "Events & Celebrations",
    body: "Showers, rehearsal dinners, milestone birthdays, anniversaries and private dinners — tablescapes, entry moments and bar arrangements designed as one composition.",
    from: "From $650",
  },
  {
    num: "03",
    title: "Everyday & Subscriptions",
    body: "Designer's-choice arrangements for gifting, anniversaries and just-because, plus weekly, biweekly or monthly standing orders for homes and offices.",
    from: "From $95",
  },
  {
    num: "04",
    title: "Sympathy & Tributes",
    body: "Casket and standing sprays, urn surrounds, service arrangements and quiet pieces for the home. Coordinated directly with funeral homes across the parish.",
    from: "From $185",
  },
  {
    num: "05",
    title: "Home Decor & Styling",
    body: "Our decorative service: vessels, permanent botanicals, mantels, entryways, dining tables and whole-room refreshes — styled in place, in your light.",
    from: "By consultation",
  },
  {
    num: "06",
    title: "Corporate & Hospitality",
    body: "Recurring lobby, front-desk and dining-room arrangements for practices, hotels and restaurants, with seasonal changeovers on a fixed schedule and invoice.",
    from: "Monthly accounts",
  },
] as const;

/** Options offered in step one of the booking flow. */
export const bookingServices = [
  {
    value: "Wedding Florals",
    note: "Ceremony, reception and personal flowers, with installation",
  },
  {
    value: "Event or Celebration",
    note: "Showers, dinners, milestones and private gatherings",
  },
  {
    value: "Everyday or Subscription",
    note: "Gifting arrangements and standing weekly or monthly orders",
  },
  {
    value: "Sympathy & Tributes",
    note: "Service pieces, sprays and arrangements for the home",
  },
  {
    value: "Home Decor & Styling",
    note: "Vessels, permanent botanicals and full-room decorative work",
  },
  {
    value: "Corporate & Hospitality",
    note: "Recurring arrangements on a contracted schedule",
  },
] as const;

export const budgets = [
  "Under $250",
  "$250 – $750",
  "$750 – $2,000",
  "$2,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
] as const;

export const meetingModes = [
  "In studio — 8883 Highland Rd",
  "By phone",
  "On site at the venue",
] as const;

export const process = [
  {
    num: "01",
    title: "Consultation",
    body: "We talk through the occasion, the space, the palette you're drawn to and the budget you'd like to stay inside. Bring photographs, fabric, a venue name — anything that sets the tone.",
  },
  {
    num: "02",
    title: "Proposal",
    body: "Within three business days you receive a written design proposal: stem direction, vessels, quantities, delivery and installation, and an itemized cost. Revisions are expected, not extra.",
  },
  {
    num: "03",
    title: "Design",
    body: "On approval and deposit, your date is held. Stems are ordered specifically for your commission and conditioned in studio for two to three days before arranging begins.",
  },
  {
    num: "04",
    title: "Delivery",
    body: "We deliver, place and style on site — then return for breakdown and vessel collection where the commission calls for it. You are never left with the cleanup.",
  },
] as const;

export const faqs = [
  {
    q: "How far in advance should I book a wedding?",
    a: "Nine to twelve months is comfortable for peak season — March through May and October through November fill first. That said, we hold a small number of dates for shorter timelines, so it is always worth asking. Deposits secure the date; design details can be finalized much later.",
  },
  {
    q: "Do you take same-day orders?",
    a: "Yes, when placed before 1:00 PM on a weekday and subject to studio capacity. Same-day work is designer's choice — we build from the freshest stems on hand in the palette you specify, which is very often the better arrangement anyway.",
  },
  {
    q: "What does the decorative service include?",
    a: "Everything around the flowers. Vessels and containers, permanent botanicals for spaces that can't sustain fresh stems, greenery and garland, candlelight, mantel and entryway styling, seasonal changeovers, and tablescape design. We can style with pieces you already own or source new ones to a budget.",
  },
  {
    q: "Is there a minimum for weddings and events?",
    a: "Full-service weddings with installation begin at $2,800, which reflects the sourcing, studio time and on-site labor involved. Smaller celebrations and elopement packages start well below that, and personal flowers alone can be ordered without a minimum.",
  },
  {
    q: "Do you deliver, and how far?",
    a: "We hand-deliver throughout greater Baton Rouge — including Prairieville, Zachary, Denham Springs, Gonzales and St. Francisville. Delivery is quoted by distance at the time of order. Larger installations are delivered and set by our own team rather than a courier.",
  },
  {
    q: "Can I request specific flowers?",
    a: "Absolutely, and we'll tell you honestly what is realistic for your date. Some varieties are seasonal, some travel poorly in Louisiana humidity, and some are simply better substituted. Where a request isn't right for the day, we propose an alternative that reads the same way.",
  },
  {
    q: "What happens after I submit a booking request?",
    a: "Your request reaches the studio immediately and a designer replies within one business day to confirm the time or offer the nearest alternative. Nothing is charged at booking, and the consultation itself is complimentary.",
  },
] as const;

export const collections = [
  {
    title: "The Quiet",
    body: "Ivory, bone and soft green. Sculptural single-variety work with plenty of air around it — the studio's signature register.",
    tags: ["Monochrome", "Architectural", "Year-round"],
  },
  {
    title: "Garden Gathered",
    body: "Loose, asymmetric and full of movement, as though cut that morning. Roses, ranunculus, trailing foliage and seasonal branches.",
    tags: ["Romantic", "Textural", "Spring & Fall"],
  },
  {
    title: "The Installation",
    body: "Scale work for ceremonies and venues — arbors, suspended forms, stair and mantel runs, entry structures built on site.",
    tags: ["Large format", "On-site build", "Events"],
  },
  {
    title: "The Decorative",
    body: "Permanent botanicals, vessels and objects for rooms that need to look considered every day of the year, not only on the day of the party.",
    tags: ["Interiors", "Long-lasting", "Styled in place"],
  },
] as const;

export const navLinks = [
  { href: "#about", label: "Studio" },
  { href: "#services", label: "Services" },
  { href: "#collections", label: "Collections" },
  { href: "#process", label: "Process" },
  { href: "#visit", label: "Visit" },
] as const;
