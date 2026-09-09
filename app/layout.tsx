import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { contact, site } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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

const description =
  "Beyond Fitness is a doctor-led fitness and wellness centre in Nungambakkam, Chennai. Founded by Dr. Ram Niranjan — training and nutrition built on your bloodwork, across 5,000 sq ft.";

/**
 * Preview deployments must resolve their own OG image, not the production
 * domain's — that host still serves the previous site, so every preview link
 * shared with the client would render a stale or broken card. Production
 * deploys and local builds keep the canonical domain.
 */
const metadataOrigin =
  process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" &&
  process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : site.url;

export const metadata: Metadata = {
  metadataBase: new URL(metadataOrigin),
  title: {
    default: "Beyond Fitness — Doctor-Led Fitness in Chennai",
    template: "%s · Beyond Fitness",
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
    title: "Beyond Fitness — Doctor-Led Fitness in Chennai",
    description,
    images: [
      {
        url: "/media/og.jpg",
        width: 1200,
        height: 630,
        alt: "The training floor at Beyond Fitness, Nungambakkam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond Fitness — Doctor-Led Fitness in Chennai",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2efe9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0d" },
  ],
  colorScheme: "light",
};

/**
 * Structured data. Every field is drawn from verified legacy content —
 * HealthClub is the accurate schema type for this business.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthClub", "LocalBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.legalName,
  alternateName: "Beyond Fitness — Doctor-Run Gym",
  description,
  url: site.url,
  telephone: "+91-91149-11432",
  image: `${site.url}/media/og.jpg`,
  logo: `${site.url}/media/logo-light.png`,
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
      className={`${instrument.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-on-ink"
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
