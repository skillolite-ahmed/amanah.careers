# Amanah Careers — Job directory editing guide

## What has been added

- A prominent job-title/skill/company and location search immediately after the homepage hero, plus Explore Jobs in the desktop/mobile navigation and footer. All search and browse links go to the directory, not the support form.
- `/jobs`: public directory with search and experience, location, category and company filters.
- `/jobs/<job-id>`: a page for each published opportunity with a role summary, responsibilities, skills, experience, location, screening date, resume tips, free resume assistance, personalised job search support, original vacancy application links and feedback.
- The existing homepage, Action Kit, contact destinations, services and payment model remain intact.
- Feedback opens the user's mail app with a prefilled message; it does not automatically submit or store analytics. The user must send the email. No backend, paid database, authentication or automated scraping has been added.

## Initial publication: 27 approved vacancies

Ahmed Suhail confirmed the final publication approval for the 27 selected vacancies on 22 December 2026. The six employers and the 27 vacancies are included in the CSV files, with company and role screening and availability dates based on that confirmation. The app does not claim independent religious certification or independently recheck all live applications. Check the actual assigned duties, source JD and listing availability regularly. The directory displays only verified and in-date records.

There are 19 job-specific official employer links, four original company-posted LinkedIn job links, and four official employer career-listing links (three Sasken and one KPIT). The four listing-only buttons tell users to locate the specific job by title or reference ID. Replace these with exact job-specific links as soon as you obtain them. No pending-screening vacancies are included in the initial release.

## Where your files live

| File | Purpose | Can I edit it? |
| --- | --- | --- |
| `data/companies.csv` | Company master | Yes |
| `data/vacancies.csv` | Approved vacancy records | Yes |
| `src/jobs/publishedJobs.json` | Automatically generated public data | No; the build regenerates it |
| `src/jobs/JobPages.tsx` | Job directory, detail page and application guide | Only for design or wording changes |
| `src/jobs/jobs.css` | Responsive job directory styling | Only for design changes |
| `src/config/site.ts` | Official WhatsApp, form, email and navigation links | Yes, if contact destinations change |
| `scripts/job-data.mjs` | CSV validation and publication rules | Developer only |
| `vercel.json` | Deep-link routing | Developer only |

Use UTF-8 CSV files. You can edit them in Excel, Google Sheets or LibreOffice. Preserve the original column names in row 1. Format IDs, dates and URLs as plain text to avoid spreadsheet auto-formatting.

## 1. Add or verify a company

Open `data/companies.csv`. The six approved companies are already listed, with the founder’s confirmation recorded.

For a new company, add a row. Fill the following columns:

| Column | What to enter |
| --- | --- |
| id | Unique lower-case ID, hyphenated (example: `company-name`). Never change it after publishing jobs. |
| name | Exact company name. |
| website | Official HTTPS company domain. |
| careers_url | Official career portal. |
| application_hosts | Allowed employer-authorised host(s), separated by `\|`. No https:// or paths. Verify the actual host before adding it; do not allow broad third-party domains without evidence. |
| industry | Company's industry. |
| logo_path | Optional. Leave blank to display a neutral company icon. If authorised to use a logo, put the image in public/company-logos/ and enter /company-logos/company-name.webp (PNG, WEBP, JPEG). |
| verified_on | Actual completion date of human company screening, YYYY-MM-DD. |
| verified_by | Internal reviewer name or ID. |
| verification_notes | Brief evidence reference or non-sensitive screening summary. Keep detailed internal evidence private. |

Do not fill verification dates or reviewer fields until human verification is completed. Stock screening alone is not employment verification.

## 2. Add a vacancy after final verification

Open your private research worksheet or the official vacancy page. Review each new lead individually:

1. Open the official company careers page; check that the role is still accepting applications.
2. Confirm the correct employer, location, job ID, experience range and actual responsibilities. Resolve conflicting experience ranges.
3. Complete company and role-level halal employment screening. Obtain advisor guidance if required, and resolve uncertain project/client exposures. This is a human decision, not automatic.
4. Prefer an exact job-specific official employer application link. If the employer has posted the job on LinkedIn, use that original job-specific posting. If the original official listing is the only available route, check that the exact vacancy is still listed and supply its reference ID or exact title. The UI clearly labels listing-only links. Add an authorised application host to the company master when needed.
5. Copy **only the approved row** from the shortlist to `data/vacancies.csv`. If manually adding a row, use the same columns. Do not copy the private notes if they contain confidential information.
6. Update the fields below with actual checked information. Use concise original summaries, not copied job advertisements. Separate skills and responsibilities using a pipe character (`|`).

| Column | What to enter |
| --- | --- |
| id | Unique job ID (lowercase, digits, hyphens); keep unchanged. |
| company_id | Exact ID from company master. |
| title | Confirmed vacancy title. |
| location | City or location; if multiple, separate with / (e.g., Bengaluru / Pune). |
| experience_min | Minimum years, as a number (e.g., 3). |
| experience_max | Maximum years; leave blank for open-ended 5+ or similar. |
| category | Job category such as Data Engineering or Embedded Systems. |
| skills | Relevant skills separated by pipes, e.g. Python\|SQL\|Azure. |
| summary | Short paraphrased job description. |
| responsibilities | Brief responsibilities separated by pipes. |
| source_url | Link to JD evidence (HTTPS). |
| application_url | Confirmed job-specific official application page, original company-posted LinkedIn job, or official employer vacancy listing (HTTPS). |
| source_kind | official_detail = exact employer link; official_listing = official vacancy list; company_linkedin = original company-posted LinkedIn job. |
| reference_id | Official job/requisition ID if available. |
| status | verified only after both company and role approval; closed to remove. Other accepted private workflow values: shortlisted, pending, rejected. |
| verified_on | Actual completed human role-screening date, YYYY-MM-DD. |
| verified_by | Reviewer name or internal ID. |
| verification_notes | Short non-sensitive evidence reference confirming role approval. |
| application_checked_on | Date a human checked that applications are accepted, YYYY-MM-DD. |
| closing_date | Known closing date, YYYY-MM-DD; blank if employer does not publish one. |
| direct_application_confirmed | yes for a checked official_detail or company_linkedin job-specific link; no for an official_listing fallback. For fallbacks, source_url and application_url must match. |
| review_notes | Optional private workflow notes; avoid putting confidential information into a public repository. |

The file must be saved as UTF-8 CSV. The generator prevents a verified row with missing approval evidence, invalid dates, invalid experience ranges, incorrect company links or invalid link types from publishing. A validation error blocks the build; correct the named row and retry.

## 3. Keep listing availability current

We chose a maximum 14-day manual application-check window for the initial MVP. A vacancy automatically disappears after its 14-day check window or its known closing date, whichever comes first. The website does not continuously check the employer portal; closed jobs can remain visible between checks, so check active applications regularly. To renew today, recheck the real link, then update application_checked_on to the actual date and save. Do not update the date without checking.

To close a role immediately, change its status to closed (or delete its row) and redeploy. Old detail URLs will show Opportunity unavailable. If a company or role loses approval, move its affected jobs out of verified status and redeploy.

To edit an existing vacancy, locate its ID and change the necessary fields, not the ID. Re-screen if responsibilities or employer change.

## 4. Upload to GitHub and deploy safely

Keep the existing GitHub repository and Vercel project.

1. Download the updated website ZIP, extract it, and open the inner project folder (the one containing package.json).
2. Use your existing job-directory feature branch, or create one from the current production branch if it does not exist (example: feature/halal-job-directory).
3. Replace/add project files using the same paths. Do not overwrite the .git folder. Do not upload node_modules, dist, the private shortlist, confidential evidence, credentials or other private data.
4. Commit the website update on that branch.
5. Open the Vercel preview and navigate to /jobs. The preview should show the homepage search and 27 approved opportunities (while the approval/check dates remain current). Test a search with no matches: it must provide a link to browse all verified jobs. The release marker is v5-home-job-search.
6. After approving one or more roles, update the two CSV files, commit them and review the generated Vercel preview again. Check the role title, skills, experience, Halal Verified badge, official link, resume help, support link and feedback.
7. Merge only when satisfied. Vercel then deploys to your existing domain. No domain, DNS or billing change is required.

For future vacancy updates, only edit data/companies.csv or data/vacancies.csv and commit the file(s). No React/TypeScript editing is required. If your GitHub repository is public, the CSV source itself may be visible even though the public website bundles only reviewed fields. Keep the private review sheet separately and only include approved rows and non-sensitive evidence references in the repo.

## 5. Local preview and tests (for you or your developer)

Use Node.js 22.12+ or newer. From the project root:

```sh
npm ci
npm run dev
npm run jobs:test
npm run lint
npm run build
node scripts/verify-update.mjs
npm run preview
```

The dev and production build commands automatically regenerate public job data. After editing CSV files while the dev server is open, restart the server or run npm run jobs:publish. Running npm run build is sufficient before deployment.

No new runtime library or paid service is needed.

## 6. FAQ

**Are the 27 included?** Yes. They are included based on the founder’s final approval. Any new vacancy requires company and role screening and a current availability check before publication.

**Why are logos blank?** No company logo files were provided; a neutral building icon appears rather than guessing or using an unverified logo. Add approved assets later as described above.

**Where do user resumes go?** Contact Us opens the existing Amanah Careers WhatsApp conversation for 100% free resume assistance. The separate personalised job-search button opens the existing client form; it retains the existing service and payment arrangements.

**How is feedback received?** Yes/No opens an email draft addressed to the existing official contact email, including the opportunity details. The user must press send. There is no automatic feedback database or submission counter in this MVP.

**Why could the directory become empty?** All records may be closed or outside the 14-day availability-check window. Recheck the actual opportunities and update the dates only for roles that remain available.
