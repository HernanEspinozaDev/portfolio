import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../node_modules/.cache/portfolio-prerender/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const template = await readFile(file, 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--dialog-html-->')) {
  throw new Error('Missing prerender placeholders in dist/index.html');
}

const { appHtml, dialogHtml } = await render();
const html = template.replace('<!--app-html-->', () => appHtml)
  .replace('<!--dialog-html-->', () => dialogHtml);
await writeFile(file, html);
