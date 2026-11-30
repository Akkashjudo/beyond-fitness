# Beyond Limit

Marketing site for **Beyond Limit Lifestyle Centre** — *a doc run gym* — a
doctor-led fitness and wellness facility in Nungambakkam, Chennai.

Rebranded from *Beyond Fitness* in 2026. The pre-rebuild static site is
preserved untouched in [`legacy/`](legacy/); the content audit behind the
rebuild is in [CONTENT-INVENTORY.md](CONTENT-INVENTORY.md). A before/after of
the hero is in [`docs/before-after.jpg`](docs/before-after.jpg).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Motion (Framer Motion) · Lucide · `next/font` · `next/image`

```bash
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

No dependencies were added for the rebrand — the redesign uses what was
already in `package.json`.

## Brand

| | |
|---|---|
| Name | Beyond Limit |
| Tagline | a doc run gym |
| Legal / display name | Beyond Limit Lifestyle Centre |
| Signature pink | `#FF1A6E` |

The supplied logo is a stacked lockup (mark over `BEYOND` / `LIMIT` / `A DOC
RUN GYM`). Everything on the site is cut from that one file — nothing is
redrawn:

| Asset | Source | Used for |
|---|---|---|
| `public/media/mark.png` | mark, trimmed and squared, greyscale+alpha | CSS mask in the header / mobile menu |
| `public/media/logo-lockup.png` | full lockup, transparent | footer, 404 |
| `public/media/logo-light.png` | lockup on black | JSON-LD `logo` |
| `app/icon.png`, `app/apple-icon.png` | mark on black | favicon, iOS icon |
| `public/media/og.jpg` | lockup over the training-floor photo | OG / Twitter card |

**The header mark is a CSS mask filled with `currentColor`**, not an `<img>`.
It inherits and transitions colour with the text beside it from a single
asset, with no swap flicker. Only its alpha channel is ever read, which is why
it is stored as greyscale+alpha — that alone took it from 101 KB to 10.7 KB.

**Two pinks exist and that is deliberate.** The UI accent is the original
signature `#FF1A6E`, preserved from the previous brand. The logo artwork
renders in its own native `#FC027B`. They are 8° apart in hue and never sit
adjacent at a size where the difference reads.

## Design system

The direction is **clinical performance**: deep black chapters, one signature
pink, chalk and ash typography. Sharp geometry (2px radius at most), hairline
rules instead of heavy cards, an athletic grotesque for headlines and an
editorial serif used *only* in italic, one phrase at a time, as a counterpoint.

All tokens live in [`app/globals.css`](app/globals.css) under `@theme`.

| Token | Value | Notes |
|---|---|---|
| `void` | `#050507` | page floor |
| `ink` | `#0a0a0c` | alternating section surface |
| `carbon` / `slate` | `#101014` / `#16161b` | panels / hover |
| `chalk` / `paper` | `#ffffff` / `#edebe7` | headings / body |
| `ash` / `dim` | `#a8a49d` / `#85817a` | secondary / labels |
| `pink` | `#ff1a6e` | the accent |

Contrast on `void`: chalk 20.4:1 · paper 16.8:1 · ash 8.6:1 · dim 5.5:1 ·
pink 5.45:1. **`dim` carries every eyebrow label on the site, so it could not
be a decorative grey**, and pink clears AA as text rather than only as
decoration.

**Type.** Archivo (display) + Geist (body) + Geist Mono (labels) + Instrument
Serif (italic accent only — the upright is never used, so only the italic face
is downloaded).

Every heading ramp **saturates at ~1280px**, so a 1366 laptop and a 1920
monitor get identical heading sizes. This is the main defence against the
"giant AI heading" failure mode.

## Structure

```
app/            layout (fonts, metadata, JSON-LD), page, globals.css,
                robots.ts, sitemap.ts, not-found, icon, apple-icon
components/
  layout/       Navbar, MobileMenu, MobileCta, Footer, Logo
  motion/       FadeUp · Stagger · LineReveal · ImageReveal · Parallax ·
                Counter · RuleWipe
  sections/     Hero, Difference, Method, Founder, Training, Statement,
                Facility, Gallery, Testimonials, Faq, CtaBanner, Contact,
                ContactForm
  ui/           Button, SectionHeader, Marquee, Icons, SpotlightCard,
                Lightbox, ScrollProgress, Glow
lib/site.ts     every piece of copy, contact detail and asset path
public/media/   processed imagery
docs/           before/after reference
legacy/         the original static site, untouched
```

`lib/site.ts` is the single source of truth. Copy changes go there, not into
components.

## Things worth knowing before you edit

**`isolate` on a section traps z-index inside it.** Every section sets
`isolate` so its background `<Glow>` stays behind its own content. That
creates a stacking context, so anything declaring a high z-index *inside* a
section still resolves under the header. The gallery `Lightbox` therefore
renders through a **portal to `<body>`** — in place, its `z-150` was losing to
the header's `z-100`.

**Line-reveal masks must be taller than the line box.** The display faces run
at `line-height` 0.92–0.96, tighter than the font's own content area, so
`overflow-hidden` clips descenders. `LineReveal` and the hero's `.unmask`
wrappers pad the bottom by `0.18em` and give it back with `-0.14em` margin, so
the leading is unchanged.

**Fonts must stay on `<html>`.** Tailwind v4 declares `--font-display` on
`:root`; a `var()` there can only see custom properties also defined on
`:root`. Moving the `next/font` variable classes to `<body>` silently breaks
every display face.

**The hero animates in CSS, not Motion.** It carries the LCP text and the
primary CTA, so neither waits on — or can be hidden by — client JS. Motion is
used there only for scroll-linked parallax.

**Never call `motion.create()` during render.** It returns a new component
type each pass, so React remounts the subtree and replays animations.
`components/motion/index.tsx` resolves a fixed `TAGS` map at module scope.

**Don't run `next build` while `next dev` is running.** They contend for
`.next` and the build fails with spurious `next/font` module-not-found errors.
Stop the dev server (and `rm -rf .next` if it already happened).

**`SpotlightCard` writes CSS custom properties from a raw listener**, not
React state, so pointer movement never re-renders. It ignores non-mouse
pointers — a touch "move" would park the glow where the finger lifted.

**Source imagery is low resolution.** Nothing is wider than 1600px and most
assets are ~1170px. A film-grain overlay masks upscaling on the full-bleed
sections. Higher-resolution photography is the single biggest available
visual upgrade.

**Two gallery images are CGI renders**, not photographs (reception and the
arrival corridor). They are labelled as such in the Facility section and must
not be presented as documentary photos.

**`lobby.jpg` was retouched.** The render carried a wall sign reading BEYOND
*FITNESS*. The mark and the word BEYOND were already correct, so only the
sub-line was replaced, using the `LIMIT` lettering lifted from the supplied
logo and stamped as a multiply so it picks up the wall's own lighting. The
untouched original is recoverable from git history.

**"Beyond Doc" is not a stale brand reference.** It is physically cast into
the dumbbells in `dumbbells.jpg`. It stays.

## Behaviour

- The enquiry form has **no backend** — it composes a pre-filled WhatsApp
  message and opens `wa.me`, matching the legacy behaviour and where the
  business actually replies. Wire a real endpoint before relying on it for
  lead capture.
- The sticky mobile CTA appears past the hero and retracts for good once the
  contact section is in range, so it never covers the form or the footer.
- The mobile menu closes itself at the `lg` breakpoint. It is `lg:hidden`, so
  a rotation or window resize while it was open would otherwise leave the page
  scroll-locked behind an invisible overlay.
- `prefers-reduced-motion` is honoured throughout: animations resolve to their
  final state rather than being skipped, so nothing becomes unreachable. The
  hero's `.rise` / `.unmask` drop their animation entirely, which leaves the
  content in its natural position.

## Deployment

Pushed to `Akkashjudo/beyond-fitness`; the existing Vercel project auto-deploys
`main`. `vercel.json` pins the framework to `nextjs` because the project was
originally created against a plain-HTML repo and Vercel reuses its stored
preset rather than re-detecting.

**No custom domain is live.** `SITE_URL` in `lib/site.ts` defaults to the
working `*.vercel.app` origin, because pointing canonical tags and OG images
at a domain that serves nothing breaks every shared link preview. When a
domain is attached to the Vercel project, set:

```
NEXT_PUBLIC_SITE_URL = https://your-domain.example
```

in Vercel → Settings → Environment Variables and redeploy. Nothing else needs
to change.

The previous trading name is kept in JSON-LD `alternateName` so existing brand
searches for "Beyond Fitness" still resolve here after the rename.

## Measured results

Lighthouse 12, headless Chrome. **Live** is the deployed Vercel origin;
**local** is `next start` on the same build.

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Desktop — live | **99** | **100** | **100** | **100** |
| Mobile — live (simulated 4G) | **94** | **100** | **100** | **100** |
| Desktop — local | 100 | 100 | 100 | 100 |
| Mobile — local | 92 | 100 | 100 | 100 |

| | LCP | CLS | TBT |
|---|---|---|---|
| Desktop — live | 0.8s | 0.021 | **0ms** |
| Mobile — live | 3.1s | 0.019 | 50ms |
| Desktop — local | 0.7s | **0** | **0ms** |
| Mobile — local | 3.3s | **0** | 30ms |

Zero failing accessibility, best-practices or SEO audits anywhere.

Mobile scores *better* live than locally — the CDN more than offsets the
network hop. The CLS that appears only on the live origin (~0.02, against a
0.1 "good" threshold) is the webfont swap: locally the fonts arrive instantly,
so the fallback is never really on screen. `next/font` already generates a
metric-matched fallback; closing the last 0.02 is not worth further weight.

Verified separately: no horizontal overflow at 375 or 1440, no console errors
on a clean load, no element left at opacity 0 after a full-page scroll, and
the gallery dialog opens, keyboard-navigates, unmounts and restores focus.

**Not verified here: the Google Maps embed.** The in-app browser used for
testing blocks third-party iframes outright — no request was issued — so the
map rendered blank locally. The `<iframe>` and its `src` are unchanged from
the previous build. Check it in a normal browser before launch.

## Not built, and why

- **Video** — no video assets exist in the project.
- **Blog / editorial** — no content exists to fill it.
- **Email contact** — the legacy site has no email address anywhere; one was
  not invented.
- **Member/transformation counts** — no such figures exist in the source
  material.

Member testimonials describe specific clinical outcomes (HbA1c, thyroid,
weight). They are presented verbatim as attributed member statements, never
restated as claims by the business, and carry an "individual results vary"
disclosure. **Confirm with the client that these are real, consented
statements before going live.**
