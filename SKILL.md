---
name: fapam-design
description: Use this skill to generate well-branded interfaces and assets for FAPAM (Ferme Agro Pastorale le Mérite) — a Togolese poultry farm producing day-old chicks — for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, logo/chick marks, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key facts: bilingual FR/EN (French-first), B2B/industrial tone, no emoji. Primary green `#1B5E3F`, gold accent `#E6A417`, Togo-red accent `#B8362B`, warm paper `#F7F4EC`. Type: Archivo (display) + IBM Plex Sans (body) + IBM Plex Mono (data). The chick is the imposed brand symbol — use the `ChickMark` / `Logo` / `Monogram` / `Crest` components, never redraw it. Load `styles.css` for tokens and `_ds_bundle.js` for components (`window.FAPAMDesignSystem_e12436`).
