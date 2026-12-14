# Test report — Amanah Careers refinement

## Passed local checks
- TypeScript syntax-only transpilation of all 20 files in src with the globally installed TypeScript 5.8.3: 0 errors. This is not a full project type-check.
- Five service definitions; Action Kit mounted immediately after Services and before How It Works; both LinkedIn URLs match requested destinations.
- Original payment component body preserved byte-for-byte from latest input ZIP; approved payment milestone wording unchanged.
- Resume assets: 2 original full pages and 1 updated full page; all three WebP files decoded, original page proportions retained. Private names, contact fields, employers, locations and selected commercial amounts masked in flattened image pixels; source PDFs excluded. Visual inspection performed; candidate consent and factual verification still required before publishing. These are anonymised demonstration assets, not anonymous in the strict sense (remaining career details may permit reidentification).
- CSS specifies a 1.5-second resume transformation, reduced-motion alternative, and responsive layouts. Browser timing and actual responsive rendering not yet verified in the production React runtime.

## Blocked checks
- `npm ci --offline --ignore-scripts --no-audit --no-fund`: failed (ENOTCACHED for Vite). npm registry DNS/network lookup failed. Original package manifest and lockfile retained unchanged rather than silently downgrading dependencies.
- `npm run build`: failed at TypeScript because vite/client and node type definitions were not installed. Vite bundling and full project type-check could not be completed.
- `npm run lint`: failed because oxlint was not installed.
- Production React browser interaction/responsive tests, external destination reachability, and commercial ATS testing are not verified. Do not treat this archive as a fully tested production release. Run the commands in README-UPDATE.md on a machine with npm registry access before merging.

No GitHub access, pushes, deployment, or external form submission performed.

## V2.1 recheck
- Verified original and updated archive source differences. The previous archive contained an enclosing project directory; the actual active entry in index.html references /src/main.tsx. A stale or nested branch checkout is a possible cause of the unchanged preview, not a confirmed diagnosis of the user's deployment.
- `node scripts/verify-update.mjs`: 8/8 static source checks passed.
- `node --check scripts/verify-update.mjs`: passed.
- Repeated TypeScript syntax-only transpilation: 20 files, 0 errors.
- npm registry still fails DNS resolution. Full build, lint and browser verification of the React app remain blocked by missing dependencies. Chromium exists but does not substitute for the missing app dependencies.
