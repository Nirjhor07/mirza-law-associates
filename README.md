# Mirza Law Associates — Bilingual Website

Static bilingual (English & Bangla) website for **Mirza Law Associates**, built with Next.js App Router (JavaScript) and Tailwind CSS, configured for static export (`output: 'export'`).

## Prerequisites

- Node.js 20+ and npm

## Setup & Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/` for English or `http://localhost:3000/bn/` for Bangla.

## Static Build & Deployment

This project is configured in `next.config.mjs` with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }`.

```bash
npm run lint
npm run build
```

Running `npm run build` generates a deployable static site in the `out/` directory:
- `out/index.html` (`/`) — deterministic English entry page with visible Bangla link
- `out/en/index.html` (`/en/`) — English route (`<html lang="en">`)
- `out/bn/index.html` (`/bn/`) — Bangla route (`<html lang="bn">`)

To preview the exported `out/` directory locally:

```bash
npx serve out
```

Deploy the contents of `out/` to any static host (Netlify, Vercel static, Cloudflare Pages, GitHub Pages, S3, or Nginx/Apache).

## Content & Translation Editing

All editable copy, contact details, and navigation targets are centralized in:
- `src/content/site.js` — Phone, WhatsApp, Email, Facebook URL, Google Maps link, image paths, and `productionDomain`.
- `src/content/translations.js` — Complete English (`en`) and Bangla (`bn`) copy, practice areas, chairman section, and disclaimers.

## Replacing the Chairman Portrait

1. Save the client-approved portrait as `public/images/chairman.jpg`.
2. In `src/content/site.js`, set `images.chairmanPortrait` to `"/images/chairman.jpg"`.
3. Update `chairman.portraitAlt` in `src/content/translations.js` if needed, then rebuild (`npm run build`).

## Updating the Logo & Favicons

- The supplied logo lives at `public/brand/logo.png`. Keep its aspect ratio intact and display it on a light background.
- App Router icon files live at `src/app/favicon.ico`, `src/app/icon.png`, and `src/app/apple-icon.png`. Replace these files if the brand mark changes.

## Production Domain & SEO Metadata

Before launch, set `productionDomain` in `src/content/site.js` (for example, `"https://mirzalawassociates.com"`). Leaving it empty prevents placeholder domains from appearing in published metadata. Once set, `src/content/metadata.js` will automatically emit canonical URLs, `hreflang` alternates (`en`, `bn`), and Open Graph URLs.

## Image Licensing

See `IMAGE-CREDITS.md` for full source URLs, photographers, and license details (CC0 1.0 and CC BY 2.0).

## Items Requiring Client & Legal Verification Before Launch

1. **Chairman Details:** Confirm the Chairman's exact English name, approved Bengali spelling, role/title, and any regulatory credentials to publish.
2. **Chairman Portrait:** Supply the actual approved photograph for `public/images/chairman.jpg` and confirm permission to publish.
3. **Legal & Bengali Copy Review:** Have a qualified lawyer and fluent Bengali reviewer approve all English and Bangla copy, practice-area descriptions, and disclaimers.
4. **Contact & Facebook URL:** Confirm the exact Facebook page URL (currently linked to `https://www.facebook.com/` as a placeholder until the firm's page slug is provided), phone, WhatsApp, email, and Dhaka office address.
5. **Production Domain & Optional Additions:** Confirm the production domain, and supply office hours or a privacy policy if you wish to add them later.
