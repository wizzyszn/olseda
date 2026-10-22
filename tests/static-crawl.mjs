import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve('dist/site');
const files = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith('.html')) files.push(path);
  }
}

await walk(root);
assert.equal(files.length, 14, 'Expected thirteen public pages and one 404 page');
await assert.rejects(readFile(join(root, 'journal/index.html')), 'Journal should not be in the build');
await assert.rejects(readFile(join(root, 'portfolio/index.html')), 'Portfolio should not be in the build');

const titles = new Set();
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const name = relative(root, file);
  assert.match(html, /<html lang="en-GB">/, `${name} needs a language attribute`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${name} must contain one H1`);
  assert.match(html, /<meta name="description" content="[^"]+">/, `${name} needs a meta description`);
  assert.match(html, /<link rel="canonical" href="https:\/\/olsedaevents\.co\.uk\//, `${name} needs a canonical URL`);
  assert.equal((html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length, 0, `${name} has an image without alt text`);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title, `${name} needs a title`);
  assert.ok(!titles.has(title), `${name} has a duplicate title`);
  titles.add(title);

  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = match[1].split('#')[0];
    if (!href || href.startsWith('/assets/')) continue;
    const target = href === '/' ? join(root, 'index.html') : href === '/404.html' ? join(root, '404.html') : join(root, href.slice(1), 'index.html');
    await readFile(target).catch(() => assert.fail(`${name} links to missing page ${href}`));
  }
}

for (const required of ['assets/css/site.css', 'assets/js/site.js', 'robots.txt', 'sitemap.xml']) {
  await readFile(join(root, required));
}

assert.doesNotMatch(await readFile(join(root, 'sitemap.xml'), 'utf8'), /\/journal\//);

console.log(`Static crawl passed: ${files.length} HTML files, metadata, images, and internal links verified.`);
