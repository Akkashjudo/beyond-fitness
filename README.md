# Beyond Fitness

Marketing site for Beyond Fitness Lifestyle Centre — a doctor-led fitness and
wellness facility in Nungambakkam, Chennai.

Rebuilt from the previous static site. The old site is preserved untouched in
[`legacy/`](legacy/); the audit that drove this rebuild is in
[CONTENT-INVENTORY.md](CONTENT-INVENTORY.md).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Motion (Framer Motion) · Lucide · `next/font` · `next/image`

```bash
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Design system

The direction is **clinical luxury**: a warm bone paper canvas broken by
full-bleed near-black photographic chapters, with a single accent sampled from
the facility's own lighting. Sharp geometry (2px radius at most), hairline
rules instead of cards, and an editorial serif paired with a technical
grotesque.

All tokens live in [`app/globals.css`](app/globals.css) under `@theme`.

| Token | Value | Notes |
|---|---|---|
| `bone` | `#f2efe9` | primary canvas |
| `linen` / `paper` | `#e8e4db` / `#faf8f4` | recessed / raised light surfaces |
| `ink` | `#0b0b0d` | dark chapters |
| `body` / `mute` / `faint` | `#3d3a35` / `#5f594f` / `#6b6456` | text ramp — **all three clear 4.5:1 on both bone and linen** |
| `crimson` / `crimson-lift` | `#be1e4d` / `#e8517d` | accent on light / on dark |
| `brass` | `#b49b6c` | secondary, from the brass ceiling and dumbbells |

**Type.** Instrument Serif (display) + Geist (UI/body) + Geist Mono (labels).
The serif carries the editorial voice; the tracked-out grotesque `structural`
utility carries the performance voice and keeps the serif from drifting into
spa territory.

Every heading ramp **saturates at ~1280px**, so a 1366 laptop and a 1920
monitor get identical heading sizes. Verified:

| viewport | 390 | 768 | 1024 | 1280 | 1366 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|
| h1 | 44 | 62 | 75 | 84 | 84 | 84 | 84 |
| h2 | 30 | 38 | 43 | 48 | 48 | 48 | 48 |

## Structure

```
app/            layout (fonts, metadata, JSON-LD), page, globals.css,
                robots.ts, sitemap.ts, not-found, icon
components/
  layout/       Navbar, MobileMenu, MobileCta, Footer, Logo
  motion/       FadeUp · Stagger · LineReveal · ImageReveal · Parallax · Counter
  sections/     Hero, Difference, Method, Founder, Training, Statement,
                Facility, Testimonials, Faq, CtaBanner, Contact, ContactForm
  ui/           Button, SectionHeader, Marquee, Icons
lib/site.ts     every piece of copy, contact detail and asset path
public/media/   processed imagery
legacy/         the original static site, untouched
```

`lib/site.ts` is the single source of truth. Copy changes go there, not into
components.

## Things worth knowing before you edit

**Fonts must stay on `<html>`.** Tailwind v4 declares `--font-display` on
`:root`; a `var()` there can only see custom properties also defined on
`:root`. Moving the `next/font` variable classes to `<body>` silently breaks
every display face.

**The hero animates in CSS, not Motion.** It carries the LCP text and the
primary CTA, so neither waits on — or can be hidden by — client JS. Motion is
used there only for scroll-linked parallax. Keep it that way; the entrance
ladder is also deliberately short (settles ~0.9s) because a longer one
measurably degraded LCP and Speed Index.

**Never call `motion.create()` during render.** It returns a new component type
each pass, so React remounts the subtree and replays animations. `components/
motion/index.tsx` resolves a fixed `TAGS` map at module scope instead.

**`sizes` describes width, but crops are often height-constrained.** With
`object-cover` in a portrait box, an ultra-wide source (`entrance.jpg` is
1600×618) resized to `w=640` is only 247px tall and gets upscaled. The desktop
panels therefore request an explicit large candidate rather than a `vw` value.

**Source imagery is low resolution.** Nothing is wider than 1600px and most
assets are ~1170px. Layouts are built around that limit, and a film-grain
overlay masks upscaling on the full-bleed sections. Higher-resolution
photography is the single biggest available visual upgrade.

**Two gallery images are CGI renders**, not photographs (reception and the
arrival corridor). They are labelled as such in the Facility section and must
not be presented as documentary photos.

## Behaviour

- The enquiry form has **no backend** — it composes a pre-filled WhatsApp
  message and opens `wa.me`, matching the legacy behaviour and where the
  business actually replies. Wire a real endpoint before relying on it for
  lead capture.
- The sticky mobile CTA appears past the hero and retracts for good once the
  contact section is in range, so it never covers the form or the footer.
- `prefers-reduced-motion` is honoured throughout: animations resolve to their
  final state rather than being skipped, so nothing becomes unreachable.

## Deployment

Pushed to `Akkashjudo/beyond-fitness`; the existing Vercel project auto-deploys
`main`. `vercel.json` pins the framework to `nextjs` because the project was
originally created against a plain-HTML repo and Vercel reuses its stored
preset rather than re-detecting.

**`beyondfitness.in` is not live.** It resolves in DNS but has no A record, so
canonical tags and OG images pointed at it would break every shared link
preview. `SITE_URL` in `lib/site.ts` therefore defaults to the working
`*.vercel.app` origin. When the domain is attached to the Vercel project, set:

```
NEXT_PUBLIC_SITE_URL = https://beyondfitness.in
```

in Vercel → Settings → Environment Variables and redeploy. Nothing else needs
to change.

## Measured results

Lighthouse against `next start` (production build):

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Desktop | 99 | 100 | 100 | 100 |
| Mobile (throttled 4G) | 92 | 100 | 100 | 100 |

CLS 0 and TBT ≤40ms on both. Mobile LCP is 3.4s under Lighthouse's simulated
4G; the hero image itself is only 31 KiB, so real-world LCP behind a CDN is
substantially better.

No horizontal overflow at 320 / 390 / 430 / 768 / 1024 / 1280 / 1366 / 1440 /
1536 / 1920.

## Not built, and why

- **Video** — no video assets exist in the project.
- **Blog / "Beyond the Workout"** — no editorial content exists to fill it.
- **Email contact** — the legacy site has no email address anywhere; one was
  not invented.
- **Member/transformation counts** — no such figures exist in the source
  material.

Member testimonials describe specific clinical outcomes (HbA1c, thyroid,
weight). They are presented verbatim as attributed member statements, never
restated as claims by the business, and carry an "individual results vary"
disclosure. **Confirm with the client that these are real, consented
statements before going live.**
