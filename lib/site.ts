/**
 * Single source of truth for every piece of Beyond Limit content.
 *
 * Everything factual here traces back to the original site (see
 * CONTENT-INVENTORY.md). No qualification, statistic, service, outcome or
 * contact detail is invented — the 2026 copy pass rewrote how things are
 * said, never what is claimed.
 *
 * NOTE: "Beyond Doc" is NOT a stale brand reference — it is physically cast
 * into the dumbbells in /media/dumbbells.jpg. It stays as written.
 */

/**
 * Canonical origin for metadata, JSON-LD and the sitemap.
 *
 * No custom domain is attached yet, so this defaults to the origin that is
 * actually live — pointing canonical tags and OG images at a domain that
 * serves nothing breaks every shared link preview. Override it the moment a
 * domain is attached:
 *
 *   Vercel → Settings → Environment Variables
 *   NEXT_PUBLIC_SITE_URL = https://your-domain.example
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://beyond-fitness-three.vercel.app";

export const site = {
  name: "Beyond Limit",
  legalName: "Beyond Limit Lifestyle Centre",
  tagline: "a doc run gym",
  position: "A doctor-led approach to fitness",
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

/** Labels name what the visitor will find, not what we call it internally. */
export const nav = [
  { label: "Approach", href: "#approach" },
  { label: "Founder", href: "#founder" },
  { label: "Programmes", href: "#programmes" },
  { label: "Facility", href: "#facility" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "A doctor-led approach to fitness",
  headline: ["Fitness With Purpose.", "Health Without Compromise."],
  description:
    "A personalised approach to strength, fitness and long-term wellbeing, guided by medical expertise and evidence-informed training principles.",
  primaryCta: "Book Your Consultation",
  secondaryCta: "Explore Our Approach",
  facts: [
    { value: "5,000", unit: "sq ft", label: "Nungambakkam facility" },
    { value: "05", unit: "stages", label: "In every programme" },
    { value: "1:1", unit: "", label: "Coaching attention" },
  ],
} as const;

/** The brand argument. Three beats: setup, inversion, consequence. */
export const difference = {
  eyebrow: "Why Beyond Limit",
  headline: ["More Than a Gym.", "A Better Approach to Health."],
  lede: "Your fitness should be built around your body, your health and your goals. We bring professional guidance and personalised training together so you build strength, improve physical wellbeing and develop habits that hold.",
  cells: [
    {
      label: "The starting point",
      title: "Most gyms begin with a workout.",
      body: "A membership, a floor tour, a split pulled off the shelf. None of it knows whether your thyroid is underactive, your iron is low, or your blood sugar has been drifting for a year.",
    },
    {
      label: "The difference",
      title: "We begin with your bloodwork.",
      body: "Diagnostics come first, read by a practising doctor. Only then does anyone decide what you should be lifting, eating or recovering from.",
      feature: true,
    },
    {
      label: "Why it matters",
      title: "Two people, one goal, two different plans.",
      body: "Identical targets can call for opposite programmes. Training built on your own numbers is the difference between progress you can measure and effort you hope is working.",
    },
  ],
} as const;

/** The five verified stages. */
export const method = {
  eyebrow: "The approach",
  headline: ["Five Stages.", "One Continuous Cycle."],
  lede: "Every member moves through the same protocol — and leaves with a plan no one else is following.",
  stages: [
    {
      n: "01",
      title: "Blood Analysis",
      lede: "Data before assumptions.",
      body: "Comprehensive diagnostics establish your baseline — metabolism, hormones, deficiencies — before a single session is written.",
      image: "/media/cable-station.jpg",
      alt: "Weight plates and the cable station on the main floor",
      position: "55% 50%",
    },
    {
      n: "02",
      title: "Doctor Consultation",
      lede: "A physician reads your results.",
      body: "One-to-one with Dr. Ram Niranjan. Your history, your routine and your goals are interpreted through a clinical lens rather than a sales one.",
      image: "/media/founder.jpg",
      alt: "Dr. Ram Niranjan, founder of Beyond Limit",
      position: "50% 26%",
    },
    {
      n: "03",
      title: "Custom Plan",
      lede: "Built for your biology.",
      body: "Training and nutrition engineered around what your diagnostics actually show — not a template shared across a hundred members.",
      image: "/media/dumbbell-rack.jpg",
      alt: "Dumbbell rack beside the Consistency pillar",
      position: "55% 50%",
    },
    {
      n: "04",
      title: "Hybrid Coaching",
      lede: "Supported on and off the floor.",
      body: "Coaching in-house with professional staff, plus continuous remote programming and check-ins wherever you happen to be that month.",
      image: "/media/functional-zone.jpg",
      alt: "The functional training zone at Beyond Limit",
      position: "50% 50%",
    },
    {
      n: "05",
      title: "Quarterly Review",
      lede: "Progress you can prove.",
      body: "Bloodwork is re-tested and the plan adjusted against real numbers. Then the cycle begins again.",
      image: "/media/strength-bay.jpg",
      alt: "The strength bay beneath the Dedication pillar",
      position: "45% 55%",
    },
  ],
} as const;

/**
 * Services. Each one says who it is for as well as what it is, so the section
 * reads as nine distinct answers rather than nine paraphrases.
 */
export const programmes = {
  eyebrow: "Programmes",
  headline: ["Different Goals.", "One Personalised Approach."],
  lede: "Every programme runs under the same clinical oversight — training, nutrition and recovery managed as one plan rather than three.",
  items: [
    {
      title: "The Signature Transformation",
      audience: "The full programme, start to finish",
      summary:
        "Diagnostics, consultation, programming, coaching and review run as one continuous cycle — so every decision about your training is made with your current numbers in front of us.",
      image: "/media/floor-overview.jpg",
      alt: "The main training floor at Beyond Limit",
      featured: true,
    },
    {
      title: "Personal Training",
      audience: "One-to-one attention on the floor",
      summary:
        "Certified coaches working to a brief set under medical oversight. Sessions are structured, progressed deliberately, and reviewed against what you came here to change.",
      image: "/media/functional-zone.jpg",
      alt: "The functional training zone, used for one-to-one coaching",
    },
    {
      title: "Weight Training",
      audience: "Strength that holds up over time",
      summary:
        "Programming for muscle, joint integrity and metabolic health, built around the load your body can actually recover from rather than an arbitrary split.",
      image: "/media/power-racks.jpg",
      alt: "Power racks, platforms and the Smith machine",
    },
    {
      title: "HIIT Training",
      audience: "Conditioning without overreaching",
      summary:
        "Intervals dosed to your measured cardio capacity. Hard enough to move the needle, controlled enough that you recover before the next session.",
      image: "/media/machine-floor.jpg",
      alt: "The plate-loaded machine floor",
    },
    {
      title: "Indoor Cycling",
      audience: "Cardiovascular work with a clear target",
      summary:
        "Heart-rate-zoned sessions in a dedicated spin studio, so you always know which zone you are training in and what it is for.",
      image: "/media/cardio.jpg",
      alt: "The cardio deck, with treadmills beside floor-to-ceiling windows",
    },
    {
      title: "Nutrition Consulting",
      audience: "Eating that fits your life",
      summary:
        "Meal structure built from your bloodwork and your actual routine — practical enough to keep up once the novelty has worn off.",
      image: "/media/free-weights.jpg",
      alt: "The free-weight area and dumbbell rows",
    },
    {
      title: "Medical Lifestyle Coaching",
      audience: "Sleep, stress and the habits around training",
      summary:
        "Clinical guidance on the factors that decide whether training works, managed alongside your programme rather than treated as an afterthought.",
      image: "/media/founder.jpg",
      alt: "Dr. Ram Niranjan",
    },
    {
      title: "Hybrid Coaching",
      audience: "Demanding schedules and frequent travel",
      summary:
        "In-house sessions when you are here, continuous programming and check-ins when you are not. Your plan does not pause because you did.",
      image: "/media/dumbbell-rack.jpg",
      alt: "Dumbbell rack beside the Consistency pillar",
    },
    {
      title: "Gym Membership",
      audience: "Training independently, in the right room",
      summary:
        "Full access to 5,000 sq ft of equipment and recovery, inside a facility where clinical oversight is there when you want it.",
      image: "/media/leg-press.jpg",
      alt: "The leg press and pressing station",
    },
  ],
} as const;

export const philosophy = {
  eyebrow: "Our philosophy",
  headline: ["Train With Intention.", "Progress With Confidence."],
  body: "Meaningful progress begins with understanding your individual needs. We prioritise informed decisions, structured training and sustainable improvement over quick fixes — because the plan you can keep is the one that changes anything.",
} as const;

export const founder = {
  eyebrow: "The founder",
  headline: ["The Expertise", "Behind Your Progress."],
  name: "Dr. Ram Niranjan",
  role: "Founder · Beyond Limit Lifestyle Centre",
  credentials: ["M.B.B.S", "Fitness Specialist", "Nutrition Consultant"],
  body: [
    "Dr. Ram Niranjan is a practising medical doctor working across two fields that rarely share a room: clinical medicine and scientific fitness.",
    "That combination is the whole premise of Beyond Limit. Programmes here carry his clinical oversight — grounded in bloodwork, evidence and individual exercise science rather than a training script passed between members.",
  ],
  quote:
    "Fitness isn't a six-week season. It's a clinical decision your body makes for life — when the programme is built right.",
  facts: [
    { label: "Discipline", value: "Medicine + Fitness" },
    { label: "Approach", value: "Evidence-informed" },
    { label: "Focus", value: "Lifestyle disease" },
    { label: "Method", value: "Personalised" },
  ],
  image: "/media/founder.jpg",
} as const;

export const facility = {
  eyebrow: "The facility",
  headline: ["Built For Better", "Training."],
  lede: "5,000 sq ft in Nungambakkam — closer to a wellness clinic than a commercial gym floor.",
} as const;

/**
 * Gallery — six photographs of the real facility, no frame repeated.
 *
 * The two architectural renders that used to sit here are gone: the room has
 * since been photographed, so showing CGI of it was simply out of date, and
 * the "shown as renders" disclaimer went with them.
 *
 * Each card carries the aspect its photograph was actually shot at, so the
 * container adapts to the image rather than the image being cut to fit the
 * container. The nine new frames are 3:2; the cardio deck is a portrait
 * frame and gets a portrait card — forcing it into 3:2 threw away 43% of it.
 * Rhythm along the rail comes from card width as well as orientation.
 */
export const facilityGallery = [
  {
    src: "/media/power-racks.jpg",
    alt: "Power racks, lifting platforms and the Smith machine",
    label: "Racks + platforms",
    caption: "The lifting floor",
    position: "50% 50%",
  },
  {
    src: "/media/machine-floor.jpg",
    alt: "Rows of plate-loaded machines reflected in the mirror wall",
    label: "Strength",
    caption: "Plate-loaded systems",
    position: "50% 50%",
  },
  {
    src: "/media/dumbbells.jpg",
    alt: "Chrome Beyond Doc dumbbells on a two-tier rack",
    label: "Custom equipment",
    caption: "Beyond Doc dumbbells",
    position: "50% 50%",
  },
  {
    src: "/media/free-weights.jpg",
    alt: "The free-weight area and dumbbell rows beside the Consistency pillar",
    label: "Free weights",
    caption: "The free-weight bay",
    position: "55% 50%",
  },
  {
    src: "/media/cardio.jpg",
    alt: "Treadmills lined up along floor-to-ceiling windows",
    label: "Cardio",
    caption: "Daylight cardio deck",
    position: "50% 40%",
    portrait: true,
  },
  {
    src: "/media/leg-press.jpg",
    alt: "The leg press and pressing station under the Discipline pillar",
    label: "Lower body",
    caption: "Pressing station",
    position: "50% 55%",
  },
] as const;

export const amenities = [
  "Air-conditioned throughout",
  "Clinical hygiene standards",
  "Steam rooms (M/W)",
  "Ice baths (M/W)",
  "Premium lockers",
  "Luxury changing rooms",
  "Member pantry",
  "Dedicated spin studio",
  "Functional training space",
  "Modern equipment",
] as const;

export const stats = [
  { value: 5000, suffix: " sq ft", label: "Facility in Nungambakkam" },
  { value: 5, suffix: " stages", label: "In the Beyond method" },
  { value: 100, suffix: "%", label: "Doctor supervised" },
  { value: 1, suffix: " : 1", label: "Coaching attention" },
] as const;

export const testimonialSection = {
  eyebrow: "Member experiences",
  headline: ["Progress,", "In Their Own Words."],
  disclosure:
    "Member accounts are individual experiences shared in their own words. Results depend on your starting point, adherence and medical history, and are not a guaranteed outcome.",
} as const;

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

export const faqSection = {
  eyebrow: "Questions",
  headline: ["Before You", "Book."],
} as const;

export const faqs = [
  {
    q: "What does doctor-led actually mean here?",
    a: "Beyond Limit is founded and clinically supervised by Dr. Ram Niranjan, a practising medical doctor. Diagnostics, nutrition and training are reviewed under medical protocol rather than assembled from generic training scripts.",
  },
  {
    q: "Is blood analysis part of the programme?",
    a: "Yes. Comprehensive bloodwork is stage one — it is the foundation the rest of your plan is built on, and it is re-tested at each quarterly review.",
  },
  {
    q: "Can I train with you from outside Chennai?",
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

export const finalCta = {
  eyebrow: "Start here",
  headline: ["Your Health Deserves", "More Than Guesswork."],
  body: "Discover a fitness approach built around your individual needs, goals and long-term wellbeing. Your first consultation is a conversation, not a sales pitch.",
  primary: "Book Your Consultation",
  secondary: "Visit the Facility",
} as const;

export const contactSection = {
  eyebrow: "Book · call · visit",
  headline: ["Start With A", "Conversation."],
  lede: "Tell us what you are working towards and we will take it from there — usually within 15 minutes during opening hours.",
  formTitle: "Request a consultation",
} as const;

export const goals = [
  "Weight loss & body composition",
  "Lifestyle disease management",
  "Strength & muscle building",
  "Nutrition consultation",
  "Consultation with Dr. Ram",
  "Hybrid online + offline coaching",
  "General enquiry",
] as const;

/**
 * The proof band. These are the verified differentiators, not slogans — the
 * previous two-row wall of brand phrases read as decoration and said nothing.
 */
export const proofPoints = [
  "Doctor supervised",
  "Diagnostics-led programming",
  "Evidence-informed training",
  "Personalised plans",
  "Hybrid coaching",
  "Quarterly review",
] as const;
