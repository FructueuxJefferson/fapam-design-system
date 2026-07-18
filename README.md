# FAPAM — Design System

**FAPAM — Ferme Agro Pastorale le Mérite.** A poultry farm in Assanhoun · Djegbakondji, **Togo**, breeding parent stock (souche parentale) to produce **day-old chicks** ("poussins d'un jour") sold to farmers and processors. Industrial target: **350 000 chicks / week**. Mission: end poultry imports, grow local production and consumption in Togo, with export ambition. Construction in progress; official launch end of December 2026.

Positioning: **serious, industrial B2B** — credibility, rigour and scale (visual references: Lohmann, Boire & frères) carried with **Togolese local pride**. Values: Qualité · Hygiène · Fierté locale · Excellence · Développement durable.

> This is an **original identity created from a written brief** — no prior logo, palette or assets existed. The chick symbol, wordmark, crest, palette and type pairing here are all new proposals. Everything is intended to be reviewed and iterated.

## Sources
- Written art-direction brief only (French). No codebase, Figma file, or existing brand assets were provided.
- No competitor assets were copied; Lohmann / Boire were used as *positioning* references (rigour, scale), not visual sources.

---

## Content fundamentals — how FAPAM writes

- **Bilingual FR / EN, French-first.** Every user-facing string ships in both languages (see `ui_kits/site-web/copy.js`). French is primary; English mirrors it.
- **Tone:** confident, industrial, plain. It sells credibility to professionals (éleveurs, abattoirs, investisseurs), not cuteness. Short declarative sentences.
- **Voice:** collective / institutional ("Notre souche", "nous vous recontactons"), addresses the client as **vous**. Avoids first-person singular.
- **Casing:** sentence case for body and buttons; **UPPERCASE only for short mono kickers/labels** (e.g. `SOUVERAINETÉ AVICOLE · TOGO`, lot/reference codes). Display headlines in sentence case.
- **Numbers carry the message:** always formatted with a space thousands separator in FR (`350 000`), comma in EN (`350,000`); currency shown as `450 F` (FCFA). Reach for a real figure over an adjective.
- **No emoji.** Ever. The one recurring pictographic accent is a small `◦` bullet and the WhatsApp glyph. Warmth comes from the chick mark and gold, not from emoji.
- **Signature lines** (see `foundations/slogans.html`):
  1. « Le poussin d'un jour, la fierté d'un pays. » / *"The day-old chick. A nation's pride."*
  2. « Notre souche, notre souveraineté. » / *"Our stock, our sovereignty."*
  3. « L'excellence, dès le premier jour. » / *"Excellence, from day one."*

---

## Visual foundations

- **Colour vibe:** Togo's national colours reframed for B2B — deep **agricultural green** (`--green-700 #1B5E3F`) as primary trust colour, warm **gold** (`--gold-500 #E6A417`) as the chick + excellence accent, and **Togo red** (`--red-600 #B8362B`) as a sparing sovereignty accent. Grounds are a **warm off-white** (`--paper #F7F4EC`) and dark green (`--green-900/950`). Never a cold grey UI — neutrals are warm (ink `#12140E`). Three palette directions were explored; **Direction C (green·gold·red)** was adopted — see `foundations/colors-directions.html`.
- **Type:** **Archivo** (display / headings / wordmark / key figures, weights 700–900, tight tracking `-0.02em`) paired with **IBM Plex Sans** (body, UI, forms) and **IBM Plex Mono** (data, references, kickers, lot numbers). Industrial, credible, full FR/EN coverage.
- **Backgrounds:** flat colour fields. Hero and footer use a subtle **dark-green diagonal gradient** (`160deg, green-800 → green-950`); everything else is flat paper or white. No photographic backgrounds shipped (add real farm photography later — see Caveats). No textures or patterns; the tricolor rule-stripe (`green→gold→red`) is the one decorative device, used on card edges, post borders and section tops.
- **Corner radii:** restrained and industrial — `--radius-md 6px` for buttons/inputs, `--radius-lg 10px` for cards. Pills (`--radius-pill`) only for badges and the language toggle. Nothing looks soft or childish despite the chick.
- **Cards:** white surface, `1px` hairline border (`--border-subtle`), soft warm low-spread shadow (`--shadow-md`). Optional `3px` gold top accent (`accentTop`) for featured blocks; `inverse` variant = dark green for feature/stat blocks.
- **Shadows:** warm-tinted (`rgba(18,20,14,·)`), low and soft — never black or glossy. `--shadow-accent` (gold glow) is reserved for CTAs on dark and used rarely.
- **Motion:** restrained. `--dur-fast 120ms` / `--dur-base 200ms`, easing `--ease-standard`. Buttons darken (`brightness .94`) on hover and nudge `translateY(1px)` on press — no bounce, no scale-pop.
- **Borders / dividers:** `1–1.5px` hairlines; over dark grounds use `--border-inverse` (`rgba(255,255,255,.14)`).
- **Focus:** `--focus-ring` (green) 3px halo; danger fields use a red halo.
- **Transparency / blur:** the sticky header uses `backdrop-filter: blur(8px)` over 92% white. Otherwise surfaces are opaque.
- **Layout:** `1200px` max content width, `28px` page gutters, sticky translucent header (`--header-height 76px`), 4px spacing grid.

---

## Iconography

- **No icon font is bundled.** The identity leans on **one owned pictographic system — the chick mark** (`ChickMark`, three treatments) — not a generic UI icon set.
- **WhatsApp** is the single brand-critical glyph (ordering channel); it is inlined as an SVG path in `ui_kits/site-web/site.jsx` and the business card. Keep it monochrome, sized 14–22px.
- For general UI icons (arrows, form affordances) in future work, use **Lucide** (https://lucide.dev) via CDN — matte, 1.5–2px stroke, which matches the industrial line weight. *This is a recommended substitution, not yet wired in — flag when adopting.*
- **No emoji, no unicode-as-icon** beyond the `◦` decorative bullet and `✓ / ✕` in do/don't and toasts.
- Logo / mark assets live in `assets/logo/` as SVG (`chick-geometric`, `chick-rounded`, `chick-minimal`) and are also rendered as React components for crisp scaling and theming.

---

## Index / manifest

**Root**
- `styles.css` — global entry (imports only). Consumers link this.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.
- `assets/logo/` — chick mark SVGs.
- `foundations/` — Design System tab specimen cards (Colors, Type, Spacing, Brand).
- `ui_kits/` — application previews.
- `SKILL.md` — Agent-Skill wrapper.

**Components** (`window.FAPAMDesignSystem_e12436.<Name>`)
- Brand (`components/brand/`): **ChickMark**, **Logo**, **Monogram**, **Crest**
- Core (`components/core/`): **Button**, **Badge**, **Card**, **Input**, **LanguageToggle**, **StatFigure**

**Intentional additions** (justified, brand-specific — not a generic set):
- **ChickMark / Logo / Monogram / Crest** — the imposed chick symbol requires owned mark components in three treatments plus lockups.
- **LanguageToggle** — the site is contractually bilingual FR/EN.
- **StatFigure** — the industrial "scale & rigour" message depends on big key figures.

**UI kits / applications**
- `ui_kits/site-web/` — bilingual homepage (vitrine + boutique + prise de commande), interactive (FR/EN toggle, order form, WhatsApp). Entry: `index.html`.
- `ui_kits/applications/business-card.html` — carte de visite recto/verso.
- `ui_kits/applications/social-post.html` — 1080×1080 launch post.

---

## Caveats
- **Fonts are Google-hosted** (Archivo, IBM Plex Sans/Mono) via `@import` in `tokens/fonts.css` — chosen for the brief, freely licensed. If you want self-hosted `.woff2` binaries, drop them in and swap the import. *(Flagged substitution.)*
- **No photography** is shipped. Real farm / chick / facility imagery would strengthen the hero, boutique and social templates — currently those rely on the chick mark and colour.
- The **chick marks, crest and wordmark are proposals** authored from the brief, not a pre-existing logo. They are meant to be chosen among and refined.
