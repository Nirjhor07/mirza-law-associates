# Mirza Law Associates — Project Tracker

**Stack:** Next.js 16.5.1 (App Router), JavaScript (`.js`/`.jsx`), Tailwind CSS v4, Static Export (`output: 'export'`)  
**Status:** In Progress  
**Last Updated:** 2026-12-12

---

## Milestones & Checklist

### Milestone 1: Discovery & Configuration
- [x] Read complete `PRD.txt`
- [x] Inspect existing Next.js project (`package.json`, `next.config.mjs`, `src/app/`, `public/`)
- [x] Verify existing brand assets (`public/brand/logo.png`, `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`)
- [ ] Configure `next.config.mjs` for static export (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`; disable `cacheComponents` & `partialPrefetching` per Next.js 16 static-export docs)

### Milestone 2: Stock Photography & Brand Assets
- [ ] Source properly licensed legal stock photography (hero architectural/law image, practice area editorial photos, optional clearly-labelled demo portrait or neutral placeholder)
- [ ] Download approved images locally to `public/images/` (no hotlinking)
- [ ] Document all image sources, photographers, licenses, and download dates in `IMAGE-CREDITS.md`
- [ ] Verify `public/brand/logo.png` and favicon assets (`favicon.ico`, `icon.png`, `apple-icon.png`) render cleanly in static export

### Milestone 3: Centralized Content & Translations (`src/content/`)
- [ ] Create `src/content/site.js` with exact PRD contact details, links, and navigation targets
  - Phone: `+880 1886335544`
  - WhatsApp link
  - Email: `cromwelllppr2@gmail.com`
  - Facebook link
  - Address (EN): `Green City Regency, Level 11; 26–27 Kakrail, Dhaka-1000.`
  - Address (BN): `গ্রিন সিটি রেজিন্সি, ১১ তলা; ২৬–২৭ কাকরাইল, ঢাকা-১০০০।`
  - Google Maps directions link
- [ ] Create `src/content/translations.js` with complete English and Bangla copy:
  - Header, navigation, CTA, language switch
  - Hero section
  - About section
  - Five practice areas (Immigration Law, Human Rights, Civil Law, Criminal Law, Revenue Law)
  - Chairman introduction (`Barrister Mirza Zillur Rahman`, neutral draft Bangla rendering / verified English spelling, demo portrait disclaimer or neutral placeholder)
  - Contact section
  - Footer & exact Bangla/English legal disclaimers
  - Localized SEO metadata (titles, descriptions, Open Graph)

### Milestone 4: App Router Structure & Styling
- [ ] Configure `src/app/globals.css` with predominantly white palette (`#FFFFFF`), navy (`#112442`), muted gold (`#B8964F`), light gray (`#F5F6F8`), accessible focus states, and `prefers-reduced-motion` support
- [ ] Configure Google Fonts / local font loading (`Libre Baskerville`, `Plus Jakarta Sans` / `Inter`, `Noto Sans Bengali`) without forcing Latin display fonts onto Bangla text
- [ ] Create route-group layouts (`src/app/(en)/layout.js` with `lang="en"` and `src/app/(bn)/layout.js` with `lang="bn"`)
- [ ] Create routes:
  - `/` (`src/app/(en)/page.js` — deterministic English entry page with visible Bangla link)
  - `/en/` (`src/app/(en)/en/page.js`)
  - `/bn/` (`src/app/(bn)/bn/page.js`)

### Milestone 5: UI Components (`src/components/`)
- [ ] `SitePage.jsx` — shared page composition for English and Bangla routes
- [ ] `Header.jsx` — logo, firm name, desktop nav, Contact CTA, language switch preserving section fragment, keyboard-accessible & dismissible mobile menu (works without JS via `<details>` or progressive enhancement)
- [ ] `Hero.jsx` — eyebrow, H1, body, Call us & WhatsApp CTAs, bright editorial layout
- [ ] `About.jsx` — About the firm section
- [ ] `PracticeAreas.jsx` — five equally weighted cards + Contact CTA
- [ ] `Chairman.jsx` — Chairman introduction with conspicuous demo label if stock portrait is used (or neutral placeholder)
- [ ] `Contact.jsx` — Phone, WhatsApp, Email, Facebook, Address, Google Maps directions (`rel="noopener noreferrer"` and accessible new-tab announcement)
- [ ] `Footer.jsx` — repeated logo, firm name, navigation, contact details, exact disclaimers

### Milestone 6: Documentation & Verification Lists
- [ ] Create `IMAGE-CREDITS.md` with full stock image credits and licensing details
- [ ] Update `README.md` with setup, development, static build/export, deployment, content editing, logo/favicon updates, chairman portrait replacement, image licensing, and production-domain metadata instructions
- [ ] Document all items requiring client/legal verification

### Milestone 7: Build & End-to-End Static Export Testing
- [ ] Run `npm run lint` and fix any issues
- [ ] Run `npm run build` and verify `out/` directory generation
- [ ] Serve `out/` locally and test `/`, `/en/`, `/bn/`, navigation anchors, language switcher, images, favicons, and all contact links (`tel:`, `wa.me`, `mailto:`, Facebook, Google Maps)
- [ ] Verify responsive mobile/tablet/desktop layouts, keyboard navigation, contrast, and zero console/broken-asset errors

---

## Issues & Decisions Log
- **Next.js 16 Static Export Compatibility:** Existing `next.config.mjs` has `cacheComponents: true` and `partialPrefetching: true`. Per `node_modules/next/dist/docs/app/guides/static-exports.md`, these must be disabled when `output: 'export'` is enabled.
- **Language-only Constraint:** Project uses JavaScript only (`.js`/`.jsx`) as requested, adapting the PRD's TypeScript file list to `.js`/`.jsx`.
- **Verification Items:** Chairman's exact English/Bangla name, title, credentials, real portrait, Facebook URL, WhatsApp number formatting, and legal review of Bangla/English copy must be confirmed by the client before launch.
