# Full-Stack Website Audit — `mahimchouhan-portfolio`

**Audited:** `2026-12-03`  
**Branch:** `staging` (audited via `chore/site-audit`)  
**Stack:** Next.js 16.4.6 (App Router, Turbopack, static export), React 19, TypeScript 5.6

---

## Executive Summary

Overall, the codebase is **lean, fast, and well-structured**. It ships zero unnecessary client-side dependencies, uses static export (`output: "export"`), has 100% asset integrity across all 46 case-study screenshots, and builds cleanly when online.

Because this is an **SEO Executive's portfolio**, the highest-impact gaps are **SEO metadata & technical SEO primitives** (missing Open Graph/Twitter tags, canonical URL, `robots.txt`, `sitemap.xml`, favicon, and JSON-LD structured data), followed by **theme persistence** and **centralizing duplicated contact/CV constants**.

### Health Scorecard

| Area | Status | Notes |
| :--- | :--- | :--- |
| **TypeScript & Build** | **Pass (Online)** | `npx tsc --noEmit` passes; `next build` passes online, fails offline due to Google Fonts fetch |
| **Asset Integrity** | **Pass** | 6 projects, 92 chart days, 46/46 `.webp` images matched (`0` missing, `0` orphaned) |
| **SEO & Discoverability** | **Needs Work** | Basic `<title>` and `<meta description>` only; missing OG, Twitter, canonical, sitemap, robots, JSON-LD, favicon |
| **Accessibility** | **Good** | Semantic landmarks, native `<dialog>` lightbox, `:focus-visible`; missing skip-link element & `aria-pressed` on theme toggle |
| **Security** | **Good** | No `dangerouslySetInnerHTML`, no secrets; external links use `rel="noopener"` (add `noreferrer`) |
| **Code Maintainability** | **Good** | Clean components; CV/LinkedIn URLs duplicated across files; no `lint` script in `package.json` |

---

## 1. High-Priority Findings (Fix First)

### 1.1 Missing Technical SEO & Social Metadata (`app/layout.tsx`, `public/`)
- **Current state:** `app/layout.tsx` only sets `title` and `description`.
- **Missing:**
  - `metadataBase` and `alternates.canonical`
  - `openGraph` (`title`, `description`, `url`, `type: "website"`, `images`) and `twitter` (`card: "summary_large_image"`) for rich previews when shared on LinkedIn, WhatsApp, or X
  - `robots.txt` and `sitemap.xml` (or Next.js App Router `app/robots.ts` and `app/sitemap.ts` configured for static export)
  - `Person` / `ProfilePage` JSON-LD structured data
  - Favicon / app icon (`app/icon.svg` or `public/favicon.ico`)

### 1.2 Unused `.skip` CSS Rule / Missing Skip-to-Content Link
- **Current state:** `app/globals.css` (lines 28–29) defines `.skip` and `.skip:focus` styles, but no `<a className="skip" href="#top">` is rendered in `app/layout.tsx` or `components/Header.tsx`.
- **Fix:** Add the skip link as the first focusable element inside `<body>` (pointing to `#work` or `#top`).

---

## 2. Medium-Priority Findings

### 2.1 Theme Selection Does Not Persist (`components/ThemeToggle.tsx`)
- **Current state:** Clicking the theme button sets `data-theme="dark"` or `"light"` on `<html>`, but does not save to `localStorage`. Refreshing the page resets the theme to the OS default. Also, the button has no `aria-pressed` state.
- **Fix:** Persist the user's choice in `localStorage`, add a tiny inline pre-hydration script in `app/layout.tsx` to apply the saved theme before first paint (preventing flash), and set `aria-pressed` on `ThemeToggle`.

### 2.2 Offline / CI Build Dependency on Google Fonts (`app/layout.tsx`)
- **Current state:** `next/font/google` downloads `Bricolage_Grotesque`, `Manrope`, and `JetBrains_Mono` from `fonts.googleapis.com` at build time. In offline or network-restricted environments, `npm run build` fails.
- **Fix:** Self-host the font files with `next/font/local` for deterministic, offline-safe builds.

### 2.3 Duplicated Contact & CV URLs (`Header.tsx`, `Hero.tsx`, `Contact.tsx`)
- **Current state:** The Google Drive CV URL and LinkedIn URL are hardcoded across `components/Header.tsx`, `components/Hero.tsx`, and `components/Contact.tsx` (twice in `Contact.tsx`).
- **Fix:** Move profile constants (name, CV URL, LinkedIn URL, email, phone) into a single `data/site.ts` module so updates happen in one place.

### 2.4 Contact Section Usability (`components/Contact.tsx`, `components/CopyButton.tsx`)
- **Current state:** Email (`mahimchouhan1@gmail.com`) and phone (`+91 73749 23639`) are plain `<span>` elements with a Copy button. Also, `CopyButton.tsx` does not clear its `setTimeout` when clicked repeatedly or unmounted.
- **Fix:** Make email a `mailto:` link and phone a `tel:` link (while keeping the Copy button), and clean up the timeout ref in `CopyButton.tsx`.

---

## 3. Low-Priority Findings & Polish

1. **External Link `rel` Attribute (`Header.tsx`, `Hero.tsx`, `Contact.tsx`):** External `target="_blank"` links use `rel="noopener"`. Update to `rel="noopener noreferrer"`.
2. **Inline Style Overrides (`Hero.tsx`, `Contact.tsx`):** `Hero.tsx` (`style={{paddingTop:'56px'}}`) and `Contact.tsx` (`style={{paddingBlock:'clamp(28px,5vw,56px)'}}`) override CSS classes inline. Move these into `app/globals.css`.
3. **JSON Type Assertions (`app/page.tsx`, `Hero.tsx`):** `projectsData as unknown as Project[]` and `chart as [string, number, number][]` assume JSON files always match TypeScript types. Adding a lightweight validation check before build prevents silent runtime breaks when editing `data/*.json`.
4. **Lightbox Image Dimensions (`components/Lightbox.tsx`):** Uses a raw `<img>` element with an `eslint-disable-next-line` comment. Passing `width`/`height` from `LbShot` helps prevent layout shift while images load.
5. **Missing `lint` / `typecheck` Scripts (`package.json`):** Add `"typecheck": "tsc --noEmit"` (and optionally ESLint) to `package.json` scripts for consistent verification.

---

## 4. Verification Snapshot (Observed During Audit)

- `npx tsc --noEmit`: **Passed** (`0` errors)
- `npm run build` (with network): **Passed** (static pages `/` and `/_not-found` generated)
- `npm run build` (offline sandbox): **Failed** (`next/font/google` cannot reach `fonts.googleapis.com`)
- Asset cross-check (`data/projects.json` vs `public/img/`): **Passed** (`46` shots, `46` `.webp` files, `0` missing, `0` orphaned)
