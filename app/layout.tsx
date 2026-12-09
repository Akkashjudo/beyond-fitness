import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { contact, site } from "@/lib/site";
import "./globals.css";

/**
 * Two families, both variable, both self-hosted by next/font.
 *
 * Plus Jakarta Sans carries every heading and figure — its geometry sits
 * closest to the logo's own letterforms. Inter carries body, labels and
 * controls. Hierarchy is built from weight and colour rather than from a
 * third face, which is what keeps the page from reading as a template.
 */
// 400 (accent), 600 (display, label) and 700 (display-hero, figures) are the
// only Jakarta weights the stylesheet asks for. 500 was being downloaded and
// never used.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Beyond Limit — Doctor-Led Fitness in Chennai";

const description =
  "A doctor-led fitness and wellness centre in Nungambakkam, Chennai. Founded by Dr. Ram Niranjan — training and nutrition built around your diagnostics, across 5,000 sq ft.";

/**
 * Preview deployments must resolve their own OG image, not the production
 * domain's — that host serves a different build, so every preview link shared
 * with the client would render a stale card.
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
  keywords: [
    "doctor-led gym Chennai",
    "medical fitness centre Chennai",
    "personal training Nungambakkam",
    "nutrition consultation Chennai",
    "Dr. Ram Niranjan",
    "Beyond Limit",
  ],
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
        alt: "Beyond Limit — doctor-led fitness in Nungambakkam, Chennai",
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
 * the accurate schema type. `alternateName` keeps the previous trading name
 * discoverable so existing brand searches still resolve here.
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
  currenciesAccepted: "INR",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
    addressLocality: contact.address.city,
    addressRegion: contact.address.region,
    postalCode: contact.address.postalCode,
    addressCountry: contact.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: "Dr. Ram Niranjan",
    jobTitle: "Medical Doctor · Fitness & Nutrition Consultant",
    image: `${site.url}/media/founder.jpg`,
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
    <html lang="en-IN" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-pink focus:px-4 focus:py-3 focus:font-medium focus:text-white"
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
