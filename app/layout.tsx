import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { contact, site } from "@/lib/site";
import "./globals.css";

/** Headline voice — athletic grotesque, variable so one file covers 400–700. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/**
 * The editorial counterpoint. Only ever set in italic, so only the italic
 * face is downloaded — the upright is never used and would be dead weight.
 */
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = "Beyond Limit — A Doc Run Gym in Chennai";

const description =
  "Beyond Limit is a doctor-led fitness and wellness centre in Nungambakkam, Chennai. Founded by Dr. Ram Niranjan — training and nutrition built on your bloodwork, across 5,000 sq ft.";

/**
 * Preview deployments must resolve their own OG image, not the production
 * domain's — that host still serves the previous site, so every preview link
 * shared with the client would render a stale or broken card. Production
 * deploys and local builds keep the canonical domain.
 */
const metadataOrigin =
  process.env.VERCEL_ENV &&
  process.env.VERCEL_ENV !== "production" &&
  process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : site.url;

export const metadata: Metadata = {
  metadataBase: new URL(metadataOrigin),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description,
  applicationName: site.legalName,
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.legalName,
    title,
    description,
    images: [
      {
        url: "/media/og.jpg",
        width: 1200,
        height: 630,
        alt: "Beyond Limit — a doc run gym in Nungambakkam, Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/media/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Health & Fitness",
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

/**
 * Structured data. Every field is drawn from verified content — HealthClub is
 * the accurate schema type for this business. `alternateName` keeps the
 * previous trading name discoverable so existing brand searches still resolve
 * here after the rename.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthClub", "LocalBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.legalName,
  alternateName: [
    "Beyond Limit — A Doc Run Gym",
    "Beyond Fitness Lifestyle Centre",
  ],
  description,
  url: site.url,
  telephone: "+91-91149-11432",
  image: `${site.url}/media/og.jpg`,
  logo: `${site.url}/media/logo-light.png`,
  slogan: site.tagline,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
    addressLocality: contact.address.city,
    addressRegion: contact.address.region,
    postalCode: contact.address.postalCode,
    addressCountry: contact.address.country,
  },
  founder: {
    "@type": "Person",
    name: "Dr. Ram Niranjan",
    jobTitle: "Medical Doctor · Fitness & Nutrition Consultant",
    sameAs: contact.founderInstagram,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "05:00",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "07:00",
      closes: "13:00",
    },
  ],
  sameAs: [contact.instagram, contact.founderInstagram],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The font variables must live on <html>, not <body>: Tailwind's @theme
    // declares --font-display on :root, and a var() there can only see custom
    // properties that are also defined on :root.
    <html
      lang="en-IN"
      className={`${archivo.variable} ${instrument.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-pink focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // Serialised from a local literal — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
