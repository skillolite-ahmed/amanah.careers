# Amanah Careers — local review and branch update

This is the complete modified source project, not a deployment. Extract the archive. The active entry is src/main.tsx and App imports src/components. Root-level duplicate files from the original ZIP are inactive and intentionally preserved.

## Before publishing
1. Obtain permission for the resume demonstration and confirm the updated resume's facts, including revised Indifi dates, self-employment status and newer employment/skills. Review the anonymised images for remaining identifying details; no original PDFs are included.
2. The current environment could not install the original locked npm dependencies. On an internet-connected machine with a compatible Node.js version, run:

```sh
npm ci
npm run build
npm run lint
npm run dev
```

3. Review both resume pages before the 1.5-second transition, final one-page resume, replay and all four tabs, keyboard interaction, reduced-motion mode, menu, links, and responsive widths (320, 360, 390, 430, 768, 1024, 1280, 1440, 1920). Check browser console and production preview via `npm run preview` after a successful build. See TEST-REPORT.md for completed vs blocked checks.
4. The website's original canonical/contact configuration was preserved; verify it against your live domain before deployment.

## Updating a Git branch
In your existing repository create `feature/website-refinement-v2`. Copy the contents of this archive's project folder into that branch, retaining your existing .git directory and any repository configuration not supplied in the ZIP. Review `git diff`, run checks above, then commit: `feat: refine website UI and introduce animated Action Kit`. Merge only after reviewing a successful build and browser tests. No deployment has been performed here.

## V2.1 — fix for unchanged previews
The full V2.1 ZIP has package.json, index.html, src/ and public/ directly at archive root. The changed-files-only ZIP is an overlay for the original supplied project; extract into the existing repository root, overwriting matching files, not inside a new nested folder. Retain .git.

From the repository root, run `node scripts/verify-update.mjs` to verify the updated source and document assets. Then run `git status --short`, `npm ci`, `npm run build`, and `npm run preview`. Open the URL printed by Vite. Check that five service cards and the Action Kit are visible.

In browser DevTools Console, run `document.querySelector('main')?.dataset.amanahRelease`. The expected result is `v2.1-action-kit`. This marker is only present in the rendered new React App. Check the Vercel preview's branch, commit and project Root Directory if it is missing. Do not merge until the build succeeds and the preview is confirmed.
