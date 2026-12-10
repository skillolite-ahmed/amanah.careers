# Amanah Careers — website

Personalised halal-focused career support for experienced IT professionals. React + TypeScript + Vite + Tailwind CSS.

## Run locally

Use a supported Node.js 22 release (22.12 or newer), or a newer supported version compatible with the lockfile.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build runs TypeScript checks and creates `dist/` using Vite. Do not commit `node_modules/` or `dist/`.

## New GitHub repository and Vercel project

1. Extract the ZIP. The folder containing `package.json`, `index.html`, `src/` and `public/` is the project root.
2. Create an empty GitHub repository named `amanah-careers-website`. Keep the project files and folders in the repository root; do not upload the ZIP itself or an extra wrapper folder.
3. Commit/push to `main`. GitHub Desktop is recommended for preserving the directory structure.
4. In Vercel choose Add New > Project and import this NEW repository. Use the Vite preset, leave Root Directory at the repository root, and build with `npm run build`; output is `dist`. The included `vercel.json` specifies these settings.
5. Open the new deployment URL and verify the logo, page title, contact email, mobile menu, forms and all sections before moving the custom domain.
6. Once verified, assign `www.amanahcareers.com` and `amanahcareers.com` to the new project. If already assigned to another Vercel project, use Vercel's domain move/transfer flow or remove and re-add when ready. Keep Hostinger nameservers and preserve all mail DNS records. Use the DNS values Vercel shows for the new project, if they differ.

## Project layout

- `index.html`: single HTML entry point, SEO metadata and favicon references.
- `src/main.tsx`: React entry point.
- `src/App.tsx`: page composition and motion management.
- `src/components/`: website sections.
- `src/config/site.ts`: official domain, contact details, forms and navigation.
- `src/index.css`: layout, theme and animations.
- `public/`: approved brand kit assets, favicon and social preview.

## Brand and contact

- Website: https://www.amanahcareers.com
- Email: founder@amanahcareers.com
- Light navbar: `/amanah-careers-logo-transparent.png`
- Dark footer: `/amanah-careers-logo-white.png`
- Hero animation: `/amanah-careers-monogram-white.png`

The previous site content and animation settings are retained. Contact number and form destinations are unchanged; confirm the external forms and mailbox operate as intended before launch.

## Verification notes

The clean package was checked for source syntax, imports, branding and image paths. The full dependency install and production build must be run locally or in Vercel because the package registry was unreachable in the preparation environment.
