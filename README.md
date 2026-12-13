# Amanah Careers — simplified website

React + TypeScript + Vite. The homepage retains the original dark navy/teal Obsidian palette, white navigation, official brand assets and Inter/Manrope typography.

## Run locally

Use a Node.js version supported by the original lockfile (Node 22.12+ or newer supported release).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The six homepage sections are Hero, Purpose, Services, How It Works, Payment Model and Get Started. The existing client and partner forms, WhatsApp link, email, favicon, SEO metadata and Vercel config are preserved. Exact payment triggers and customer participation remain public; detailed screening and internal operational information are removed. There are no employment guarantees or unverified advisor claims.

## Update the existing GitHub / Vercel project

Extract the ZIP and use the folder containing `package.json`, `index.html`, `src/` and `public/` as the project root. Apply changes on a branch to the existing repository, including deletions of obsolete source files. Run the commands above and review a Vercel preview before merging. Keep the existing custom domain, project and DNS configuration. Confirm the application and partnership forms and WhatsApp destination before publishing.

Do not commit `node_modules/` or `dist/`.
