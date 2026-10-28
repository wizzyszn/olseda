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
const expectedRoutes = [
  '/', '/services/', '/services/event-decoration/', '/services/private-catering/',
  '/services/drinks-services/', '/services/kids-experiences/', '/services/rentals/', '/about/',
  '/how-it-works/', '/reviews/', '/faq/', '/book-your-event/', '/privacy-policy/'
];
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const name = relative(root, file);
  assert.match(html, /<html lang="en-GB">/, `${name} needs a language attribute`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${name} must contain one H1`);
  assert.match(html, /<meta name="description" content="[^"]+">/, `${name} needs a meta description`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
  const expectedCanonical = name === 'index.html' ? 'https://olsedaevents.co.uk/' : `https://olsedaevents.co.uk/${name.replace(/index\.html$/, '')}`;
  assert.equal(canonical, expectedCanonical, `${name} needs the correct canonical URL`);
  const robots = html.match(/<meta name="robots" content="([^"]+)">/)?.[1];
  assert.ok(robots, `${name} needs robots metadata`);
  if (name === '404.html') {
    assert.match(robots, /noindex/, '404 page should not be indexed');
  } else {
    assert.match(robots, /index, follow/, `${name} should be indexable`);
    assert.match(robots, /max-image-preview:large/, `${name} should allow large image previews`);
  }
  assert.equal((html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length, 0, `${name} has an image without alt text`);

  const ogImage = html.match(/<meta property="og:image" content="([^"]+)">/)?.[1];
  assert.match(ogImage || '', /^https:\/\/olsedaevents\.co\.uk\/assets\/images\/og\/[^"]+\.jpg$/, `${name} needs a social preview image`);
  assert.match(html, /<meta property="og:image:width" content="1200">/, `${name} needs social image dimensions`);
  assert.match(html, /<meta property="og:image:height" content="630">/, `${name} needs social image dimensions`);
  await readFile(join(root, new URL(ogImage).pathname)).catch(() => assert.fail(`${name} references a missing social preview image`));

  if (name !== 'index.html' && name !== '404.html') {
    assert.match(html, /aria-label="Breadcrumb"/, `${name} needs a visible breadcrumb`);
  }

  if (name !== '404.html') {
    const rawJsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(rawJsonLd, `${name} needs structured data`);
    const jsonLd = JSON.parse(rawJsonLd);
    const graph = jsonLd['@graph'];
    assert.ok(Array.isArray(graph), `${name} should use a schema graph`);
    const types = new Set(graph.map((node) => node['@type']));
    assert.ok(types.has('ProfessionalService'), `${name} needs business schema`);
    assert.ok(types.has('WebSite'), `${name} needs website schema`);
    const pageNode = graph.find((node) => typeof node['@type'] === 'string' && node['@type'].endsWith('Page'));
    assert.ok(pageNode, `${name} needs webpage schema`);
    assert.equal(pageNode.url, canonical, `${name} schema URL should match its canonical`);
    if (name !== 'index.html') assert.ok(types.has('BreadcrumbList'), `${name} needs breadcrumb schema`);
    if (name.startsWith('services/') && name !== 'services/index.html') {
      assert.ok(types.has('Service'), `${name} needs service schema`);
    }
    if (name === 'faq/index.html') {
      const faq = graph.find((node) => node['@type'] === 'FAQPage');
      assert.ok(faq, 'FAQ page needs FAQPage schema');
      assert.equal(faq.mainEntity.length, 4, 'FAQ schema should match the visible questions');
    }
  }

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

const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
assert.match(sitemap, /xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1"/, 'Sitemap should support image entries');
assert.match(sitemap, /<image:image>/, 'Sitemap should include image entries');
for (const route of expectedRoutes) {
  assert.ok(sitemap.includes(`<loc>https://olsedaevents.co.uk${route}</loc>`), `Sitemap is missing ${route}`);
}
assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, 'Sitemap needs a last-modified date');
assert.doesNotMatch(sitemap, /\/404\.html/, 'Sitemap should not include the 404 page');

const robotsTxt = await readFile(join(root, 'robots.txt'), 'utf8');
assert.match(robotsTxt, /Disallow: \/404\.html/, 'Robots should keep the 404 page out of search results');
assert.match(robotsTxt, /Sitemap: https:\/\/olsedaevents\.co\.uk\/sitemap\.xml/, 'Robots should point to the sitemap');

for (const required of ['assets/css/site.css', 'assets/js/site.js', 'robots.txt', 'sitemap.xml']) {
  await readFile(join(root, required));
}

assert.doesNotMatch(await readFile(join(root, 'sitemap.xml'), 'utf8'), /\/journal\//);

console.log(`Static crawl passed: ${files.length} HTML files, metadata, images, and internal links verified.`);
