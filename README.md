# Peregrin's Florist &amp; Decorative Service

Website and consultation booking service for Peregrin's Florist &amp; Decorative
Service — a floral design and home decor studio at 8883 Highland Rd, Unit D,
Baton Rouge, LA.

Built with Next.js 16 (App Router), React 19 and TypeScript.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run typecheck            # tsc --noEmit
```

## Layout

```
app/
  layout.tsx           fonts, metadata, the .js progressive-enhancement flag
  page.tsx             section composition + LocalBusiness JSON-LD
  globals.css          the whole design system (tokens, type, components)
  icon.svg             favicon
  api/booking/route.ts receives and delivers consultation requests
components/
  Booking.tsx          four-step booking flow (client)
  Header.tsx           sticky header + mobile nav (client)
  Faq.tsx              accordion (client)
  Visit.tsx            hours + live open/closed status (client)
  Hero.tsx             above-the-fold (server)
  Sections.tsx         about, services, collections, process, quote, CTA, footer
  Botanicals.tsx       line-drawn SVG art
  Reveal.tsx           scroll-reveal wrapper, one shared IntersectionObserver
lib/
  site.ts              all business details and copy
```

### Editing content

Business details, services, prices, hours, FAQs and collections all live in
`lib/site.ts`. Change them there and every section, the footer and the
structured data update together.

## Booking

`POST /api/booking` validates the request server-side, then delivers it
according to whichever environment variables are set (see `.env.example`):

| Variable | Effect |
| --- | --- |
| `BOOKING_WEBHOOK_URL` | POSTs the booking as JSON (Zapier, Make, n8n, Slack) |
| `RESEND_API_KEY` | Emails the studio via Resend |
| `BOOKING_TO_EMAIL` | Recipient address, defaults to the studio address |

With none set, requests are accepted and logged to the server console — the
flow works immediately, it just doesn't notify anyone yet. If a configured
delivery fails, the API returns 502 and the visitor is asked to call the studio
rather than being shown a false confirmation.

The studio's calendar is not connected: submitting sends a *request*, and the
UI says so. Bookable slots are weekdays 9:00–4:00 within a four-month window,
computed in the browser — real availability is not checked.

## Notes

- **No photography.** All artwork is line-drawn SVG, so nothing on the site
  misrepresents the studio's actual work. Swap in real photos when available.
- **Progressive enhancement.** Every page is server-rendered, and JS-only
  styling is scoped behind a `.js` class set before first paint. With scripts
  blocked the site still reads completely: sections visible, FAQ answers
  expanded, and the booking form replaced by a prompt to call the studio.
- **Accessibility.** Skip link, labelled controls, `aria-expanded` on the
  accordion and menu, visible focus rings, and a `prefers-reduced-motion`
  block that disables animation.

### Placeholder content to replace

These are plausible defaults, not confirmed facts:

- Hours for Wednesday–Sunday (the source listing only showed Mon and Tue, 9–5)
- Service prices and the wedding minimum
- The service-area parish list
- `hello@peregrinsflorist.com` and the `peregrinsflorist.com` domain
- FAQ specifics (lead times, same-day cutoff, delivery policy)
