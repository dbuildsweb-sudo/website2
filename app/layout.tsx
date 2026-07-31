import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Baton Rouge Floral Design & Home Decor`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "Baton Rouge florist",
    "wedding flowers Baton Rouge",
    "floral design Louisiana",
    "home decor Baton Rouge",
    "sympathy flowers",
    "flower delivery Highland Road",
  ],
  openGraph: {
    title: site.name,
    description: `${site.slogan}. Floral design and decorative styling in Baton Rouge, Louisiana.`,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport = { themeColor: "#FBFAF7" };

/**
 * Marks the document as script-capable before first paint. Every JS-only
 * style (scroll reveals, accordion, the paged booking flow) is scoped to
 * `.js`, so the server-rendered page stays fully readable if the bundle is
 * blocked or fails to load.
 */
const JS_FLAG = "document.documentElement.classList.add('js');";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
