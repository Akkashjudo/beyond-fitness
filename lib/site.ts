/**
 * Single source of truth for every piece of Beyond Limit content.
 *
 * Everything here traces back to the legacy site (see CONTENT-INVENTORY.md).
 * Nothing factual — no stat, service, credential or contact detail — is
 * invented. The 2026 rebrand renamed Beyond Fitness to Beyond Limit; the
 * business, address, phone number and people are unchanged.
 *
 * NOTE: "Beyond Doc" is NOT a stale brand reference — it is physically cast
 * into the dumbbells in /media/dumbbells.jpg. It stays as written.
 */

/**
 * Canonical origin for metadata, JSON-LD and the sitemap.
 *
 * beyondfitness.in is in DNS but has no A record, so it currently serves
 * nothing — pointing canonical tags and OG images at it would break every
 * shared link preview. Default to the origin that is actually live, and
 * override it the moment a custom domain is attached to the Vercel project:
 *
 *   Vercel → Settings → Environment Variables
 *   NEXT_PUBLIC_SITE_URL = https://beyondlimit.in
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://beyond-fitness-three.vercel.app";

export const site = {
  name: "Beyond Limit",
  legalName: "Beyond Limit Lifestyle Centre",
  tagline: "a doc run gym",
  position: "Doctor-Led Fitness · Chennai",
  url: SITE_URL,
  locality: "Nungambakkam, Chennai",
} as const;

export const contact = {
  phoneDisplay: "+91 91149 11432",
  phoneHref: "tel:+919114911432",
  whatsappNumber: "919114911432",
  whatsappHref: "https://wa.me/919114911432",
  instagram: "https://www.instagram.com/beyondfitnesslifestylecentre",
  instagramHandle: "@beyondfitnesslifestylecentre",
  founderInstagram: "https://www.instagram.com/ramniranjan",
  address: {
    line1: "1st Floor, 19, Kodambakkam High Road",
    line2: "Tirumurthy Nagar, Nungambakkam",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600034",
    country: "IN",
  },
  addressOneLine:
    "1st Floor, 19 Kodambakkam High Road, Tirumurthy Nagar, Nungambakkam, Chennai 600034",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Beyond Limit, 19 Kodambakkam High Road, Tirumurthy Nagar, Nungambakkam, Chennai 600034",
    ),
  mapEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "19 Kodambakkam High Road, Tirumurthy Nagar, Nungambakkam, Chennai 600034",
    ) +
    "&output=embed",
  hours: [
    { days: "Monday — Saturday", time: "5:00 AM — 10:30 PM" },
    { days: "Sunday", time: "7:00 AM — 1:00 PM" },
  ],
} as const;

export function whatsappLink(message: string) {
  return `${contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Method", href: "#method" },
  { label: "Founder", href: "#founder" },
  { label: "Training", href: "#training" },
  { label: "Facility", href: "#facility" },
  { label: "Contact", href: "#contact" },
] as const;

/** The five verified stages of the Beyond system. */
export const method = [
  {
    n: "01",
    title: "Blood Analysis",
    lede: "We start with data, not assumptions.",
    body: "Comprehensive diagnostics establish your baseline — metabolism, hormones and deficiencies — before a single session is programmed.",
    image: "/media/lobby.jpg",
    alt: "The Beyond Limit reception and lobby",
    position: "30% 55%",
  },
  {
    n: "02",
    title: "Doctor Consultation",
    lede: "A physician reads your results.",
    body: "One-to-one with Dr. Ram Niranjan. Your history, your lifestyle and your goals are interpreted through a clinical lens.",
    image: "/media/founder.jpg",
    alt: "Dr. Ram Niranjan, founder of Beyond Limit",
    position: "58% 20%",
  },
  {
    n: "03",
    title: "Custom Plan",
    lede: "Built for your biology.",
    body: "Nutrition and training are engineered around what your diagnostics actually show — not a template shared across a hundred members.",
    image: "/media/dumbbells.jpg",
    alt: "Custom Beyond Doc dumbbells on the rack",
    position: "52% 45%",
  },
  {
    n: "04",
    title: "Hybrid Coaching",
    lede: "Supported on and off the floor.",
    body: "Train in-house with professional coaches, and carry continuous remote programming and check-ins wherever you are.",
    image: "/media/training-floor.jpg",
    alt: "The open training floor at Beyond Limit",
    position: "48% 50%",
  },
  {
    n: "05",
    title: "Quarterly Review",
    lede: "Progress you can prove.",
    body: "Bloodwork is re-tested and the plan is adjusted against real numbers. Then the cycle begins again.",
    image: "/media/strength-floor.jpg",
    alt: "Plate-loaded strength equipment at Beyond Limit",
    position: "42% 50%",
  },
] as const;

/** Verified services. Deliberately not labelled with a count. */
export const services = [
  {
    title: "The Signature Transformation",
    summary:
      "The flagship protocol — diagnostics, consultation, plan, coaching and quarterly review, run as one continuous programme.",
    image: "/media/entrance.jpg",
    alt: "The entrance corridor at Beyond Limit",
    featured: true,
  },
  {
    title: "Personal Training",
    summary:
      "One-to-one coaching with certified trainers, working under medical protocol with structured progress review.",
    image: "/media/training-floor.jpg",
    alt: "Personal training area on the main floor",
  },
  {
    title: "Weight Training",
    summary:
      "Strength programming for sustainable muscle, joint integrity and long-term metabolic resilience.",
    image: "/media/strength-floor.jpg",
    alt: "Plate-loaded strength systems",
  },
  {
    title: "HIIT Training",
    summary:
      "High-intensity intervals dosed to your measured cardio capacity — intensity that matches what your body can recover from.",
    image: "/media/training-floor.jpg",
    alt: "Functional training space on the main floor",
  },
  {
    title: "Indoor Cycling",
    summary:
      "Heart-rate-zoned cycling in a dedicated spin studio, for cardiovascular conditioning with a clear target range.",
    image: "/media/cardio.jpg",
    alt: "The cardio zone with treadmills beside floor-to-ceiling windows",
  },
  {
    title: "Nutrition Consulting",
    summary:
      "Evidence-based meal architecture built around your bloodwork — and around how you actually eat.",
    image: "/media/lobby.jpg",
    alt: "Beyond Limit lobby",
  },
  {
    title: "Medical Lifestyle Coaching",
    summary:
      "Clinical guidance across sleep, stress and lifestyle factors, managed alongside your training.",
    image: "/media/founder.jpg",
    alt: "Dr. Ram Niranjan",
  },
  {
    title: "Hybrid Coaching",
    summary:
      "Train in-house and keep continuous remote programming and check-ins — built for people who travel.",
    image: "/media/dumbbells.jpg",
    alt: "Beyond Doc dumbbells",
  },
  {
    title: "Gym Membership",
    summary:
      "Full access to 5,000 sq ft of premium equipment and recovery, inside a doctor-led environment.",
    image: "/media/entrance.jpg",
    alt: "Facility entrance",
  },
] as const;

export const founder = {
  name: "Dr. Ram Niranjan",
  role: "Founder · Beyond Limit Lifestyle Centre",
  credentials: ["M.B.B.S", "Fitness Specialist", "Nutrition Consultant"],
  body: [
    "A practising medical doctor who works across two disciplines that rarely meet: clinical medicine and scientific fitness.",
    "Every programme at Beyond Limit carries his clinical oversight — grounded in bloodwork, evidence and individualised exercise science rather than generic training scripts.",
  ],
  quote:
    "Fitness isn't a six-week season. It's a clinical decision your body makes for life — when the programme is built right.",
  facts: [
    { label: "Discipline", value: "Medicine + Fitness" },
    { label: "Approach", value: "Evidence-Based" },
    { label: "Specialty", value: "Lifestyle Disease" },
    { label: "Method", value: "Personalised" },
  ],
  image: "/media/founder.jpg",
} as const;

export const facilityGallery = [
  {
    src: "/media/training-floor.jpg",
    alt: "The open training floor, with plate-loaded machines and racks",
    label: "Strength + Functional",
    caption: "The open floor",
    position: "50% 45%",
  },
  {
    src: "/media/dumbbells.jpg",
    alt: "Chrome Beyond Doc dumbbells on a two-tier rack",
    label: "Custom Equipment",
    caption: "Beyond Doc dumbbells",
    position: "50% 50%",
  },
  {
    src: "/media/cardio.jpg",
    alt: "Treadmills lined up along floor-to-ceiling windows",
    label: "Cardio",
    caption: "Daylight cardio deck",
    position: "50% 40%",
  },
  {
    src: "/media/strength-floor.jpg",
    alt: "Strength area lit in violet, with a pillar reading Dedication",
    label: "Strength",
    caption: "Plate-loaded systems",
    position: "50% 45%",
  },
  {
    src: "/media/lobby.jpg",
    alt: "Reception and lounge area beneath a lit ceiling grid",
    label: "Arrival",
    caption: "Reception + lounge",
    position: "50% 50%",
    render: true,
  },
  {
    src: "/media/entrance.jpg",
    alt: "The entrance corridor with illuminated columns",
    label: "The Entrance",
    caption: "Arrival corridor",
    position: "50% 50%",
    render: true,
  },
] as const;

export const amenities = [
  "Air-Conditioned",
  "Clinical Hygiene",
  "Steam Rooms (M/W)",
  "Ice Baths (M/W)",
  "Premium Lockers",
  "Luxury Changing",
  "Premium Pantry",
  "Spin Studio",
  "Functional Space",
  "Modern Equipment",
] as const;

export const stats = [
  { value: 5000, suffix: " sq ft", label: "Facility in Nungambakkam" },
  { value: 5, suffix: " stages", label: "In the Beyond method" },
  { value: 100, suffix: "%", label: "Doctor supervised" },
  { value: 1, prefix: "", suffix: " : 1", label: "Coaching attention" },
] as const;

export const testimonials = [
  {
    quote:
      "Dr. Ram is the first trainer who actually read my bloodwork before writing a programme. Down 14 kg in 6 months — and my thyroid finally normalised.",
    name: "Priya Ramaswamy",
    meta: "Member · 9 months",
  },
  {
    quote:
      "Pre-diabetic to normal HbA1c in twelve weeks. The hybrid coaching keeps me accountable even when I'm travelling. This isn't a gym, it's a clinic.",
    name: "Arjun Krishnan",
    meta: "Member · 14 months",
  },
  {
    quote:
      "The facility is genuinely world-class. Ice bath, steam, and a doctor on-site — it feels like a different category of fitness altogether.",
    name: "Sneha Natarajan",
    meta: "Member · 6 months",
  },
] as const;

export const faqs = [
  {
    q: "What makes Beyond Limit a doctor-run gym?",
    a: "Beyond Limit is founded and clinically supervised by Dr. Ram Niranjan, a practising medical doctor. Diagnostics, nutrition and training are reviewed under medical protocol rather than assembled from generic training scripts.",
  },
  {
    q: "Is blood analysis included in the programme?",
    a: "Yes. Comprehensive bloodwork is stage one of the Beyond method — it is the foundation the rest of your plan is built on.",
  },
  {
    q: "Can I do hybrid coaching from outside Chennai?",
    a: "Yes. The hybrid model is built for professionals and frequent travellers: a fully personalised plan, weekly check-ins and quarterly reviews regardless of where you train.",
  },
  {
    q: "Do you work with diabetes, PCOS or hypertension?",
    a: "Lifestyle disease management is a core focus. Dr. Ram's clinical background means programmes are designed to work safely alongside existing conditions, in coordination with the care you already receive.",
  },
  {
    q: "How do I book a consultation?",
    a: "Use the enquiry form on this page, message us on WhatsApp, or walk in to the Nungambakkam centre. Consultations are usually scheduled within 48 hours.",
  },
] as const;

export const goals = [
  "Weight Loss & Body Transformation",
  "Lifestyle Disease Reversal",
  "Strength & Muscle Building",
  "Nutrition Consultation",
  "Doctor's Consultation with Dr. Ram",
  "Hybrid Online + Offline Coaching",
  "General Enquiry",
] as const;

/** Brand phrases — the display row of the marquee. */
export const marqueeBrand = [
  "GO BEYOND",
  "TRAIN WITH PURPOSE",
  "SCIENCE-LED FITNESS",
  "MOVE BETTER",
  "BUILD STRENGTH",
  "BEYOND LIMIT",
] as const;

/** Verified credibility claims — the counter-scrolling technical row. */
export const marqueeProof = [
  "Doctor Supervised",
  "Evidence-Based",
  "Personalised Plans",
  "Hybrid Coaching",
  "Blood-Led Programming",
  "Premium Recovery",
] as const;
