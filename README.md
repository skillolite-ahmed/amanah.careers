# Amanah Careers website — Jobs Directory update

React, TypeScript and Vite. The supplied homepage, existing brand assets, Action Kit, payment journey and contact destinations are retained. The homepage has a prominent job-title/location search, linked to a verified-only public directory and per-vacancy application guidance.

## Run locally
Use Node.js 22.12+ or newer.
```sh
npm ci
npm run dev
npm run jobs:test
npm run lint
npm run build
node scripts/verify-update.mjs
npm run preview
```

## Edit vacancies
See **JOBS-GUIDE.md** for beginner-friendly maintenance and deployment instructions. The only regular editorial files are data/companies.csv and data/vacancies.csv. The generated src/jobs/publishedJobs.json is created from validated, active, approved records. The initial release includes the 27 vacancies approved by founder Ahmed Suhail on 22 December 2026. Recheck availability regularly.

Published job URLs: /jobs and /jobs/<job-id>. The supplied Vercel configuration preserves deep links for these pages. Do not commit node_modules, dist, private research files or confidential evidence. Use your existing Vercel project and a feature branch for preview; release marker: v5-home-job-search.
