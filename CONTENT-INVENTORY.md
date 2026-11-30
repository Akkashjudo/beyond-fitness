# Beyond Fitness — Content Inventory & Audit

Captured from the legacy static site before redesign. Everything factual here is
carried into the Next.js rebuild. Nothing in this file is invented — each row
traces back to `legacy/index.html`.

> **This is a historical record and is deliberately not updated.**
> It documents the site *as it was* under the Beyond Fitness name, which is
> what makes it useful as an audit trail. The business was rebranded to
> **Beyond Limit** (*a doc run gym*) in 2026; every brand name, title and
> canonical URL below is therefore superseded.
>
> For the current brand, copy and contact details, see
> [`lib/site.ts`](lib/site.ts) — the single source of truth — and
> [`README.md`](README.md).
>
> The underlying facts are unchanged by the rename: same founder, address,
> phone number, hours, services, facility and Instagram handles.

---

## 1. Business identity

| Field | Value |
|---|---|
| Legal / display name | Beyond Fitness Lifestyle Centre |
| Alternate name | Beyond Fitness (Doctor-Run Gym) |
| Positioning line (legacy) | "Chennai's only doctor-run gym" |
| Brand thesis | Where medicine meets fitness |
| Founder | Dr. Ram Niranjan — M.B.B.S, practising medical doctor |
| Founder title | Founder · Medical Doctor · Fitness & Nutrition Consultant |
| Facility size | 5,000 sq ft |
| Domain (canonical) | https://beyondfitness.in/ |
| Price band | INR premium tier |

## 2. Contact — VERIFIED, must not change

| Channel | Value |
|---|---|
| Phone | +91 91149 11432 (`tel:+919114911432`) |
| WhatsApp | https://wa.me/919114911432 |
| Address | 1st Floor, 19, Kodambakkam High Road, Tirumurthy Nagar, Nungambakkam, Chennai, Tamil Nadu 600034 |
| Instagram (brand) | https://www.instagram.com/beyondfitnesslifestylecentre |
| Instagram (founder) | https://www.instagram.com/ramniranjan |
| Hours | Mon–Sat 5:00 AM – 10:30 PM · Sunday 7:00 AM – 1:00 PM |
| Map | Google Maps embed for the address above |

> No email address exists anywhere in the legacy site. The brief asked for one —
> it cannot be supplied without inventing it. Omitted; phone/WhatsApp carry contact.

## 3. The five-stage system (VERIFIED — legacy "Beyond Scientific Transformation System")

1. **Blood Analysis** — comprehensive diagnostics: metabolism, hormones, deficiencies
2. **Doctor Consultation** — 1:1 with Dr. Ram Niranjan; history, lifestyle, goals
3. **Custom Plan** — nutrition and training engineered for the individual
4. **Hybrid Coaching** — in-house training plus continuous remote support
5. **Quarterly Review** — re-test bloodwork, re-prove progress, repeat

## 4. Services (VERIFIED — none invented)

Gym Membership · Personal Training · Weight Training · HIIT Training ·
Indoor Cycling · Nutrition Consulting · Medical Lifestyle Coaching ·
Hybrid Coaching · The Signature Transformation (flagship 5-stage protocol)

*Legacy grid listed 9 cards under a "Ten disciplines" heading — a factual
inconsistency in the old copy. Resolved in the rebuild by not claiming a count.*

## 5. Amenities (VERIFIED)

Air-Conditioned · Clinical Hygiene · Steam Rooms (M/W) · Ice Baths (M/W) ·
Premium Lockers · Luxury Changing · Premium Pantry · Spin Studio ·
Functional Space · Modern Equipment

## 6. Statistics available

| Stat | Value | Status |
|---|---|---|
| Facility size | 5,000 sq ft | verified in legacy copy + schema |
| Doctor supervised | 100% | positioning claim, retained |
| Care ratio | 1:1 | positioning claim, retained |
| Stages in the method | 5 | verified |
| Members / years open / transformations | — | **NOT PRESENT. Not invented.** |

## 7. Testimonials (legacy — see risk note)

- Priya Ramaswamy, member 9 months — 14 kg loss, thyroid normalised
- Arjun Krishnan, member 14 months — pre-diabetic to normal HbA1c in 12 weeks
- Sneha Natarajan, member 6 months — facility quality, ice bath / steam / on-site doctor

**RISK:** these carry specific clinical outcome claims (HbA1c, thyroid, kg lost).
Retained verbatim as attributed member quotes — never restated as brand claims —
and paired with an "individual results vary" disclosure. Flagged for client
confirmation that these are real, consented member statements.

## 8. FAQ (5 — VERIFIED)

1. What makes Beyond a "Doctor-Run Gym"?
2. Is blood analysis included in the program?
3. Can I do hybrid coaching outside Chennai?
4. Do you work with diabetes, PCOS, hypertension?
5. How do I book a consultation? *(consultations typically scheduled within 48 hours)*

## 9. Founder detail (VERIFIED)

- Credentials shown: M.B.B.S · Fitness Specialist · Nutrition Consultant
- Attributes: Discipline = Medicine + Fitness · Approach = Evidence-Based ·
  Specialty = Lifestyle Disease · Method = Personalised
- Quote: "Fitness isn't a six-week season. It's a clinical decision your body
  makes for life — when the program is built right."

## 10. Asset audit

| File | True size (after EXIF) | Type | Verdict |
|---|---|---|---|
| training-floor.jpg | 1170×937 | real photo, dark/amber | **Hero.** Strongest real image |
| dedication.jpg | 1170×969 | real photo, violet/pink | Gallery — strength floor |
| dumbbells.jpg | 1169×1148 | real photo, brass tone | Gallery — "Beyond Doc" custom dumbbells |
| cardio.jpg | 1169×1369 | real photo, bright daylight | Gallery — only bright image |
| founder.jpg | 980×1600 | real portrait | Founder section |
| lobby.jpg | **1600×816** (EXIF 8) | **3D render**, not a photo | Gallery / wide strip |
| facility-entrance.jpg | **1600×618** (EXIF 8) | **3D render**, not a photo | Wide cinematic strip |
| logo.png | 426×532 | white monochrome mark + wordmark | Nav / footer |

### Asset problems found

1. **EXIF orientation 8** on `lobby.jpg` and `facility-entrance.jpg`. Browsers
   auto-rotate; Next/sharp may not. **Fixed by baking the rotation into the pixels.**
2. **No image is wider than 1600px**, most are ~1170px. A 1920px full-bleed hero
   upscales ~1.6×. The layout is designed around this limit, not against it.
3. **Two images are CGI renders**, not photographs (lobby, entrance). They must
   not be presented as documentary photos of the current space.
4. `founder.jpg` has an Instagram watermark down the right edge — cropped out.
5. `4c4585caafe71704822fe42f8e91d98a.jpg` and `… (1).jpg` at project root are
   **byte-identical duplicates** (md5 `5643b675…`) and are **not Beyond assets** —
   they are a screenshot of the Devialet website, i.e. a design reference.
   Moved to `legacy/design-reference/`.
6. **No video assets exist.** Any video-testimonial direction is not possible today.
7. **No blog / knowledge content exists.** The "Beyond the Workout" section is not
   built — there is nothing factual to fill it with.
8. **The logo is white-on-transparent**, so it is invisible on the light canvas.
   The monogram is extracted and rendered as a CSS mask filled with
   `currentColor`, which also lets it recolour with the header state.
9. `training-floor.jpg` contained a half-cropped wall quote ("…L YOU START /
   …EVING IN") that read as broken text. The shared asset is cropped to remove
   it, so every consumer is clean.

## 11. Legacy functional requirements (preserved)

- Contact form serialises name / phone / goal / notes into a pre-filled WhatsApp
  message and opens `wa.me`. **No backend exists.** Behaviour retained.
- Goal dropdown options (7): Weight Loss & Body Transformation · Lifestyle Disease
  Reversal · Strength & Muscle Building · Nutrition Consultation · Doctor's
  Consultation with Dr. Ram · Hybrid Online + Offline Coaching · General Enquiry
- Floating WhatsApp button, hidden near the footer
- FAQ accordion · animated counters · scroll reveals · sticky nav · mobile menu
- `robots.txt` + `sitemap.xml` + `HealthAndBeautyBusiness` JSON-LD

## 12. Legacy SEO

- Title: "Beyond Fitness · Chennai's Only Doctor-Run Gym | Dr. Ram Niranjan"
- Canonical: https://beyondfitness.in/
- OG image: images/lobby.jpg · Twitter: summary_large_image
- Schema: HealthAndBeautyBusiness w/ address, telephone, founder, sameAs
- Keyword-stuffed `<meta name="keywords">` — **dropped** (ignored by search engines)

## 13. Sections dropped or merged in the rebuild

| Legacy section | Decision | Reason |
|---|---|---|
| Loader screen | **Removed** | Pure delay; hurts LCP, adds nothing |
| Cursor glow orb | **Removed** | Gimmick, reads cheap, costs a rAF loop |
| Floating gradient "orbs" | **Removed** | Exactly the generic AI-gradient look the brief bans |
| Bento grid (5-cell) | **Merged** into the editorial "Difference" section |
| Hero metric chips + 3-card collage | **Removed from hero** | Brief: do not clutter the hero |
| Ticker | **Kept, restyled** | Cheap, effective credibility strip |
| Amenity chips | **Merged** into Facility |
| Stats band | **Merged** into Facility |
