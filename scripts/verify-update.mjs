import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8');

const checks = [
  ['Active Vite entry', () =>
    read('index.html').includes('src="/src/main.tsx"')
  ],

  ['Release marker in rendered App', () =>
    read('src/App.tsx').includes('data-amanah-release="v5-home-job-search"')
  ],

  ['Action Kit mounted after services', () =>
    /<Approach\s*\/>\s*<ActionKit\s*\/>\s*<Values\s*\/>/.test(read('src/App.tsx'))
  ],

  ['Five service categories', () =>
    [
      'Personalised Opportunity Research',
      'Halal Employment Screening',
      'Strategic Networking',
      'Personalised Outreach Messages',
      'Career Preparation & Guidance'
    ].every(t => read('src/components/Approach.tsx').includes(t))
  ],

  ['Default screening tab and single original preview', () =>
    [
      "useState<Tab>('screening')",
      'original-condensed.svg',
      'structured-resume-v3.webp'
    ].every(t => read('src/components/ActionKit.tsx').includes(t))
  ],

  ['1.5 second animation', () =>
    read('src/components/action-kit/action-kit.css')
      .includes('ak-document-reveal 1.5s')
  ],

  ['All resume assets present', () =>
    ['original-condensed.svg', 'structured-resume-v3.webp']
      .every(name => {
        const p = resolve(root, 'public/action-kit', name);
        return existsSync(p) && statSync(p).size > 0;
      })
  ],

  ['Both exact LinkedIn destinations', () =>
    [
      'https://www.linkedin.com/in/ahmed-suhail765',
      'https://www.linkedin.com/company/aagoi/'
    ].every(t => read('src/config/site.ts').includes(t))
  ],
];

let failures = 0;

for (const [label, check] of checks) {
  let pass = false;

  try {
    pass = check();
  } catch {}

  console.log(`${pass ? 'PASS' : 'FAIL'}  ${label}`);

  if (!pass) failures++;
}

console.log(
  failures
    ? `\n${failures} checks failed. Check the repository root and copied files.`
    : '\nCleaned source verified. This is not a production-build or browser test.'
);

process.exitCode = failures ? 1 : 0;
