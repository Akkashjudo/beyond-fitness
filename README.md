# Beyond Limit

Marketing site for **Beyond Limit Lifestyle Centre** — *a doc run gym* — a
doctor-led fitness and wellness facility in Nungambakkam, Chennai.

Rebranded from *Beyond Fitness* in 2026, then taken through a full design,
copy and typography pass. The pre-rebuild static site is preserved untouched
in [`legacy/`](legacy/); the content audit behind the rebuild is in
[CONTENT-INVENTORY.md](CONTENT-INVENTORY.md).

Before/after references:
[`docs/before-after.jpg`](docs/before-after.jpg) (static site → rebuild) and
[`docs/redesign-before-after.jpg`](docs/redesign-before-after.jpg)
(rebuild → current design pass).

Positioning is **a doctor-led approach to fitness** — expertise, trust and
long-term health, not weight loss and aesthetics. Copy is written to that
brief: no "unlock your potential", no guaranteed outcomes, and no
qualification, statistic or testimonial that is not in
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

The direction is **medical credibility as modern editorial design**: deep
black chapters, one signature pink used sparingly, chalk and ash typography.
Sharp geometry (3px radius at most), hairline rules instead of heavy cards,
and a single typeface family carrying the whole hierarchy through weight
rather than through a second face.

All tokens live in [`app/globals.css`](app/globals.css) under `@theme`.

| Token | Value | Notes |
|---|---|---|
| `void` | `#050507` | page floor |
| `ink` | `#0a0a0c` | alternating section surface |
| `carbon` / `slate` | `#101014` / `#15151a` | panels / hover |
| `chalk` / `paper` | `#ffffff` / `#edebe7` | headings / body |
| `ash` / `dim` | `#a8a49d` / `#85817a` | secondary / labels |
| `pink` | `#ff1a6e` | the accent |

Contrast on `void`: chalk 20.4:1 · paper 16.8:1 · ash 8.6:1 · dim 5.5:1 ·
pink 5.45:1. **`dim` carries every small label on the site, so it could not
be a decorative grey**, and pink clears AA as text rather than only as
decoration.

**Type — two families, not four.** Plus Jakarta Sans carries every heading
and figure; Inter carries body, labels and controls. The previous build ran
Archivo, Geist, Geist Mono *and* Instrument Serif; four faces is a typography
system that has stopped making decisions. Emphasis inside a heading now comes
from the `accent` utility — a lighter cut of the same face, tinted pink —
rather than from a second family.

Type utilities: `display` / `display-hero` (headings), `accent` (in-heading
emphasis), `label` (small caps labels), `figure-text` (stats and numerals),
`lede`, `measure`.

Every heading ramp **saturates at ~1280px**, so a 1366 laptop and a 2560
monitor get identical heading sizes (verified: 72px hero at both 1440 and
2560). This is the main defence against the "giant AI heading" failure mode.

## Structure

```
app/            layout (fonts, metadata, JSON-LD), page, globals.css,
                robots.ts, sitemap.ts, not-found, icon, apple-icon
components/
  layout/       Navbar, MobileMenu, MobileCta, Footer, Logo
  motion/       FadeUp · Stagger · LineReveal · ImageReveal · Parallax ·
                Counter · RuleWipe
  sections/     Hero, Difference, Method, Founder, Programmes, Philosophy,
                Facility, Gallery, Testimonials, Faq, CtaBanner, Contact,
                ContactForm
  ui/           Button, SectionHeader, ProofBand, Icons, SpotlightCard,
                Lightbox, ScrollProgress
lib/site.ts     every piece of copy, contact detail and asset path
public/media/   processed imagery, plus the generated hero set
                (hero-wide-*/hero-tall-* in AVIF + WebP, JPEG floor).
                cable-station.jpg is referenced by no component — it is
                the original the hero crops are cut from. Do not delete.
docs/           before/after reference
legacy/         the original static site, untouched
```

`lib/site.ts` is the single source of truth. Copy changes go there, not into
components.

## Things worth knowing before you edit

**The hero is the one place that does not use `next/image`.**
`next/image` cannot art-direct: there is no way to say *this crop below
`md`, that crop above it*. Every frame we have of this facility is a 3:2
interior, and a 3:2 interior forced into a phone's 9:19 viewport is a 60%
amputation — that is what made the old mobile hero unreadable. So the hero
is a hand-built `<picture>`: two crops cut from the same original
(`cable-station.jpg`), AVIF then WebP then a JPEG floor, three widths each.
Exactly one file is fetched, the preload scanner finds it in the initial
HTML, and nothing waits on hydration. `no-img-element` does not fire inside
a `<picture>` — that is the sanctioned escape, not an oversight.

Regenerate the set from the original with the crops recorded in
`components/sections/Hero.tsx`: wide is `(610, 0, 1616, 1080)`, tall is
`(640, 0, 1558, 1080)`. **The left edge of the wide crop is not arbitrary.**
The source wall carries a painted Rocky Balboa quote that runs to x≈600;
anything left of that drags a ghost of it into the type column, where no
gradient hides it reliably. Verify with a red-minus-green scan, not by eye —
pink-on-concrete survives a dark scrim far better than it looks like it will.

**The hero photograph is masked, not covered.**
The previous hero stacked three scrims across the whole frame so white type
could sit anywhere on it. That is what turned a good photograph into brown
sludge. `hero-fade` instead masks the frame away where the type needs the
space — the pixels that remain are the photograph at full strength. The only
overlay left is a short wash under the header, where the ceiling light strips
would otherwise take the nav links down to roughly 2:1.

**A visible label and a different `aria-label` is a bug, not belt-and-braces.**
The header logo had `aria-label="Beyond Limit — back to top"` wrapped around a
visible "Beyond Limit" wordmark. axe reports that as
`label-content-name-mismatch`: a voice-control user says what they can see,
and "Beyond Limit" was not the start of the accessible name. The wordmark is
no longer hidden behind an sr-only label — the name is computed from the same
text that is on screen, so the two match by construction.

**The founder portrait is masked, not framed.** `public/media/founder.jpg` is
shot on pure black and the file is tone-lifted (`out = void + in·(255−void)/255`)
so its background sits at exactly `--color-void`. It therefore needs no
border: it is placed flush to the page edge and `portrait-fade` dissolves the
base and, on desktop, the inner edge. Replacing that file with a photo shot
on any other background will break the effect — re-run the lift, or give the
container a border again.

**The portrait's object-position is solved, not eyeballed.** The source
carries ~26% empty headroom above the subject, and the crop is vertical-only
(the source is narrower than every container). The Y values differ per
breakpoint — 67% at 4:5, 100% at 7:10 — because each aspect exposes a
different amount of overflow. Centring it parks a quarter of the panel on
empty black.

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

**Containers follow the photography, not the other way round.** Nine of the
eleven frames are 3:2 as shot, so the programme panel and the gallery cards
are 3:2 and crop nothing; the method panel is 4:3 (an 11% trim) because a
sticky portrait box would have discarded 47% of every frame. `cardio.jpg` is
the one portrait frame and carries `portrait: true`, which gives it a
portrait card — a 3:2 card threw away 43% of it.

**The gallery rail is sized by HEIGHT, not width.** Every card is the same
height and takes the width its own aspect implies, so a portrait frame is a
narrower card rather than a taller one. Sizing by width instead left the rail
as tall as its tallest card and opened a ~200px hole under every shorter one.

**Two images are still ~1170px**: `dumbbells.jpg` (the only shot of the cast
Beyond Doc dumbbells) and `cardio.jpg` (the only shot of the cardio deck).
Both are kept for their subject, not their resolution. Everything else is
1616px. Re-shooting those two is the last remaining image upgrade.

**The CGI renders are gone.** `lobby.jpg` and `entrance.jpg` were
architectural visualisations of rooms that have since been photographed, and
`lobby.jpg` additionally needed its wall sign retouched from BEYOND *FITNESS*.
Real photography replaced both, so the retouch and the "shown as renders"
disclaimer were both retired with them. Recoverable from git history if the
renders are ever wanted again.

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

Lighthouse 12 against `next start` on the production build, headless Chrome.

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Desktop | **100** | **100** | **100** | **100** |
| Mobile (simulated 4G) | **92** — all three runs | **100** | **100** | **100** |

| | LCP | CLS | TBT |
|---|---|---|---|
| Desktop | 0.7s | **0** | **0ms** |
| Mobile | 3.4s | **0** | 20–30ms |

**Zero failing audits** in accessibility, best-practices or SEO on either
profile.

**Read the mobile LCP carefully.** 3.4s is Lighthouse's *simulated* figure;
the *observed* LCP on the same run is 281ms, equal to FCP — the hero paints
on the first content paint. The simulator projects the local trace onto its
own 4G model, and against a local server that projection is pessimistic. The
number that counts is the live one, which was 2.8s on the previous build.

What the art-directed hero actually changed, from the same audit:

| LCP phase | before | after |
|---|---|---|
| Load delay | 0ms | 0ms |
| **Load time** | **2,142–2,727ms** | **109ms** |
| Render delay | 215–624ms | 2,843ms |

The hero image now arrives in a tenth of a second instead of two and a half,
because the phone is sent a 42 KB portrait crop rather than a resized
landscape frame it throws most of away. The total does not move in the lab —
the simulator simply re-attributes the time to render delay — but the
download that dominated the *live* measurement (1,944ms behind the CDN) is
gone. Re-measure live after deploying rather than trusting the lab here.

Running Lighthouse again with `--throttling.cpuSlowdownMultiplier=1` returns
the same 3.4s with TBT 0ms, which rules out main-thread work as the cause.

Total page weight 429 KiB, up 13 KiB on the previous build; TBT improved from
40–70ms to 20–30ms and Speed Index holds at 1.2s.

**Responsive sweep.** `document.scrollWidth <= clientWidth` — no horizontal
overflow — verified at 320, 390, 480, 640, 768, 834, 1024, 1280, 1440, 1920
and 2560, and the primary CTA sits above the fold at every one of them except
320×568, where it is 42px below. The headline sets to 2 lines from 640 to
768, 3 lines from 1024 up, and 4 only on phones.

Also verified: exactly one hero file fetched per load (Resource Timing, not
the network panel, which accumulates across reloads); no console errors on a
clean load; with animations forced off every hero element is `opacity: 1`,
`transform: none` and full size, so `prefers-reduced-motion` cannot strand
content; the gallery dialog opens / keyboard-navigates / unmounts / restores
focus; and the hero heading ramp is identical at 1440 and 2560.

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
