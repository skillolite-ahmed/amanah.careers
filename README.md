# Amanah Careers website

React, TypeScript and Vite. This cleaned version preserves the seven homepage sections, current branding, navigation, Action Kit, founder links, payment journey and contact destinations from the supplied main-branch snapshot.

## Run locally

Use Node.js 22.12+ or a newer supported release (validated with Node.js 24.24.0).

```sh
npm ci
npm run dev
npm run build
npm run lint
node scripts/verify-update.mjs
npm run preview
```

## Project structure

- `src/main.tsx` is the sole React entry point.
- `src/App.tsx` defines the homepage layout.
- `src/components/` contains active components only.
- `src/components/action-kit/` contains the example vacancy data and Action Kit styling.
- `src/config/site.ts` contains contact, form, LinkedIn and menu destinations.
- `src/index.css` contains the site's active design and responsive styles.
- `public/` contains the required website images, active resume previews and compatible brand/favicon variants.
- `vercel.json` retains the existing Vite build and output configuration.

## Update the existing GitHub / Vercel project

Create a branch from your current production branch, extract the ZIP and replace the project files at the repository root (where the existing package.json is located). Ensure the listed obsolete files are deleted; uploading only new files will not delete existing files.

Run the commands above, then commit the changes and review the Vercel preview before merging. Keep the existing project, domain and DNS settings. Both the HTML and rendered app contain release marker `v3-cleanup` to help identify the new deployment.

Do not commit node_modules or dist. Do not delete the repository's .git directory.

See the cleanup and validation information below.

## Cleanup summary

- Removed 56 obsolete files: 24 root-level source/unused asset files, 16 byte-identical root asset copies, 7 inactive components, 3 superseded resume images and 6 outdated release documents.
- Renamed the original ignore-list file from `download` to `.gitignore`.
- Removed the unused screening-note CSS rule. The active services and Action Kit already had the requested disclaimer text removed; the remaining text was in deleted legacy components.
- Removed the unused direct development dependency `sharp` and its exclusive lockfile entries. No remaining dependency version changed.
- Updated both non-visible release markers and the existing source verifier; cleaned six harmless regex lint warnings.
- Kept alternate public logo and favicon formats intentionally for compatibility. The current single-page original-to-structured resume demo is unchanged.
- Kept the illustrative-example labels so sample vacancies and contacts are not mistaken for real listings.

### Files to remove from your existing branch

The following paths were present in the input ZIP but have been removed in this package:
- `About.tsx`
- `ActionKit.tsx`
- `App.tsx`
- `Approach.tsx`
- `Audience.tsx`
- `Contact.tsx`
- `Difference.tsx`
- `EarlyAccess.tsx`
- `EthicalFoundation.tsx`
- `Footer.tsx`
- `HalalScreening.tsx`
- `Hero.tsx`
- `Navbar.tsx`
- `Purpose.tsx`
- `RightFit.tsx`
- `Shared.tsx`
- `Values.tsx`
- `main.tsx`
- `site.ts`
- `index.css`
- `icons.svg`
- `amanah-careers-logo.png`
- `amanah-careers-logo.svg`
- `social-sharing-og.svg`
- `amanah-careers-logo-transparent.png`
- `amanah-careers-logo-transparent.svg`
- `amanah-careers-logo-white.png`
- `amanah-careers-logo-white.svg`
- `amanah-careers-monogram-white.png`
- `amanah-careers-monogram-white.svg`
- `favicon-16.png`
- `favicon-180.png`
- `favicon-192.png`
- `favicon-32.png`
- `favicon-48.png`
- `favicon.ico`
- `favicon.png`
- `favicon.svg`
- `founder-ahmed-suhail.webp`
- `social-sharing-og.png`
- `src/components/About.tsx`
- `src/components/Audience.tsx`
- `src/components/Contact.tsx`
- `src/components/Difference.tsx`
- `src/components/EthicalFoundation.tsx`
- `src/components/HalalScreening.tsx`
- `src/components/RightFit.tsx`
- `public/action-kit/original-page-1.webp`
- `public/action-kit/original-page-2.webp`
- `public/action-kit/structured-page-1.webp`
- `CHANGELOG-V3.md`
- `CHANGELOG.md`
- `README-UPDATE.md`
- `README-V3.md`
- `TEST-REPORT-V3.md`
- `TEST-REPORT.md`
- `download` (renamed to `.gitignore`)

## Validation results (16 December 2026)

| Test | Result |
| --- | --- |
| Clean installation from updated package lock (npm ci --offline, cached registry packages) | Passed |
| TypeScript project check and Vite production build | Passed |
| Oxlint | Passed, no warnings or errors |
| Existing source verifier | 8/8 passed |
| Source dependency audit | 15/15 files reachable, no dangling relative imports |
| Required local images and icons | Passed |
| Chromium production page at 1440px, 390px and 320px | Passed |
| Visual comparison to supplied production build | Pixel-identical full-page screenshots at all three widths |
| All four tabs, tab keyboard navigation and example cards | Passed at all three widths |
| Responsive menu, service anchor and Escape | Passed at 390px and 320px |
| No horizontal overflow, local request failures or page exceptions | Passed at all three widths during interaction tests |
| Resume animation from original to structured | Passed at 1440px and 390px, 1.5 seconds, both images decoded |
| Reduced-motion resume preview | Passed at all three widths |
| Existing links and anchor targets | Passed; expected configured destinations present |

Production CSS before documentation consolidation: 41.91 kB in the supplied build, 29.71 kB after obsolete source cleanup (about 29% smaller). Core JavaScript bundle size remained 252.75 kB. Screenshot comparisons used the same isolated Chromium browser conditions, with remote fonts and other external requests blocked. External service availability and actual Google Form submissions, WhatsApp, LinkedIn accounts, Vercel/DNS and live deployment were not tested. Demo content and the approved current resume presentation were not re-authored.

Suggested branch: cleanup/website-source

Suggested commit: Clean website files and disclaimers
