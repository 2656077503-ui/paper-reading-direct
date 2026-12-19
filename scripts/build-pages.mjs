import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const source = await readFile(new URL('../worker/index.js', import.meta.url), 'utf8');
const match = source.match(/^const page = ("(?:\\.|[^"\\])*");/);
if (!match) throw new Error('Could not find the existing page in worker/index.js');

const apiOrigin = 'https://paper-reading-direct.genial-seed-5139.chatgpt.site';
const page = JSON.parse(match[1])
  .replaceAll("fetch('/api", `fetch('${apiOrigin}/api`)
  .replaceAll("api('/api", `api('${apiOrigin}/api`);
const output = new URL('../pages-dist/', import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL('index.html', output), page, 'utf8');
await writeFile(new URL('.nojekyll', output), '', 'utf8');
console.log(`Wrote ${join(output.pathname, 'index.html')}`);
