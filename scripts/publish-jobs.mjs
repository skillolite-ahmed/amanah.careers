import { fileURLToPath } from 'node:url';
import { dirname,resolve } from 'node:path';
import { publishFromFiles } from './job-data.mjs';
try { publishFromFiles(resolve(dirname(fileURLToPath(import.meta.url)),'..')); } catch(e) {console.error(e.message);process.exitCode=1;}
