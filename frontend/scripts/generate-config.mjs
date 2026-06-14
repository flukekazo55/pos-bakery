import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'public', 'config.js');
const apiUrl = (process.env.API_URL ?? 'http://localhost:8080').replace(/\/+$/, '');

if (process.env.VERCEL === '1' && !process.env.API_URL) {
  throw new Error(
    'API_URL is required for Vercel builds, for example https://pos-bakery-api.vercel.app',
  );
}

await mkdir(dirname(output), { recursive: true });
await writeFile(
  output,
  `window.__POS_BAKERY_CONFIG__ = ${JSON.stringify({ apiUrl })};\n`,
  'utf8',
);

console.log(`Generated public/config.js with API URL: ${apiUrl}`);
