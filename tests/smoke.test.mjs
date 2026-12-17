import assert from 'node:assert/strict';
import { test } from 'node:test';
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';
const routes = [
  ['/', 'Practical creative training and project talent', null, 'nairobi-conversation'],
  ['/find-talent', 'Find someone for your creative project', 'talent'],
  ['/training', 'Training in creative and digital skills', 'training'],
  ['/about-us', 'About Spark8Edge'],
  ['/partnerships', 'Partner with Spark8Edge', 'partner'],
];
for (const [path, heading, intent, photo] of routes) {
  test(`${path} renders its content and contact path`, async () => {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const text = await response.text();
    assert.ok(text.includes(heading), `Expected ${heading}`);
    if (photo) {
      assert.match(text, new RegExp(`<img[^>]+${photo}-1152\\.webp`));
      const image = await fetch(`${base}/photos/${photo}-1152.webp`);
      assert.equal(image.status, 200);
      assert.match(image.headers.get('content-type'), /image\/webp/);
    }
    const links = [...text.matchAll(/href="(https:\/\/wa\.me\/\d+\?text=[^"]+)"/g)].map(m => new URL(m[1]));
    if (intent) assert.ok(links.some(link => link.searchParams.get('text')?.toLowerCase().includes(intent)), `Expected ${intent} contact link`);
    else assert.match(text, /href="\/contact"/);
    assert.doesNotMatch(text, /href="#"|\+254\*|Placeholder for client logos|FinTech Nairobi/);
  });
}
test('About is an image-free company page and the portrait is no longer served', async () => {
  const about = await (await fetch(base + '/about-us')).text();
  assert.doesNotMatch(about.match(/<main[^>]*>[\s\S]*?<\/main>/)?.[0] ?? '', /<img\b|<picture\b/);
  for (const path of ['/', '/about-us']) {
    const html = await (await fetch(base + path)).text();
    assert.doesNotMatch(html, /vanessa-mwando|\/share\/founder\.jpg/);
  }
  for (const path of ['/photos/vanessa-mwando-portrait.webp', '/photos/vanessa-mwando.webp', '/Images/22.png', '/share/founder.jpg']) {
    assert.equal((await fetch(base + path)).status, 404, `Old portrait should not be served at ${path}`);
  }
});
test('every public content page has named sections with real targets', async () => {
  for (const path of [...routes.map(row => row[0]), '/guides/creative-project-brief', '/contact']) {
    const html = await (await fetch(base + path)).text();
    const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    const sections = [...main.matchAll(/<section\b[^>]*aria-labelledby="([^"]+)"/g)].map(m => m[1]);
    assert.ok(sections.length >= 2 && sections.length <= 7, `${path}: ${sections.length} named sections`);
    for (const id of sections) assert.ok(main.includes(`id="${id}"`), `${path}: missing ${id}`);
    assert.equal(new Set(sections).size, sections.length, `${path}: duplicate section labels`);
  }
});
test('production responses restrict resource origins and disable dynamic image optimisation', async () => {
  const home = await fetch(base + '/');
  const policy = home.headers.get('content-security-policy');
  for (const directive of ["default-src 'none'", "connect-src 'self'", "frame-ancestors 'none'"]) assert.ok(policy?.includes(directive), `Missing ${directive}`);
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(home.headers.get('x-powered-by'), null);
  assert.equal((await fetch(base + '/_next/image')).status, 404);
  assert.doesNotMatch(await home.text(), /\/_next\/image\?/);
});
test('header wordmark has an accessible home link and independent reveal layers', async () => {
  const text = await (await fetch(base + '/')).text();
  const logo = text.match(/<a[^>]*aria-label="Spark8Edge home"[^>]*>/)?.[0] ?? '';
  assert.match(logo, /href="\/"/);
  for (const part of ['left', 'eight', 'right']) {
    assert.ok(new RegExp(`<span[^>]*class="[^\"]*wordmark-${part}[^\"]*"`).test(text), `Missing ${part} reveal layer`);
  }
});
test('mobile navigation exposes real links behind a labelled control', async () => {
  const html = await (await fetch(base + '/')).text();
  const menu = html.match(/<details[^>]*class="mobile-menu"[\s\S]*?<\/details>/)?.[0];
  assert.ok(menu, 'Expected a native disclosure for mobile navigation');
  assert.match(menu, /<summary[^>]*>[\s\S]*?Menu/);
  for (const path of ['/', '/training', '/find-talent', '/partnerships', '/about-us', '/contact']) {
    assert.ok(menu.includes(`href="${path}"`), `Menu is missing ${path}`);
  }
});
test('the project brief guide is linked and has a canonical search result', async () => {
  const home = await (await fetch(base + '/')).text();
  assert.ok(home.includes('href="/guides/creative-project-brief"'));
  const response = await fetch(base + '/guides/creative-project-brief');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('https://www.spark8edge.co.ke/guides/creative-project-brief'));
  assert.match(html, /property="og:image" content="[^\"]*talent\.jpg"/);
  assert.ok(html.includes('Download the brief template'));
});
test('the audience directory follows the opening and links all three paths', async () => {
  const html = await (await fetch(base + '/')).text();
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const navigation = main.match(/<nav[^>]*aria-label="Explore by audience"[^>]*>[\s\S]*?<\/nav>/)?.[0];
  assert.ok(navigation, 'The homepage needs a named directory of audience routes');
  for (const path of ['/training', '/find-talent', '/partnerships']) assert.ok(navigation.includes(`href="${path}"`), `Directory is missing ${path}`);
  assert.ok(main.indexOf('aria-label="Explore by audience"') < main.indexOf('id="services-title"'));
});
test('canonical sitemap includes the partnerships page', async () => {
  const response = await fetch(base + '/sitemap.xml');
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<loc>https:\/\/www\.spark8edge\.co\.ke\/partnerships<\/loc>/);
});


test('homepage opening says what Spark8Edge does and offers two clear actions', async () => {
  const html = await (await fetch(base + '/')).text();
  const opening = html.match(/<section[^>]*aria-labelledby="home-title"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(opening);
  assert.match(opening, /Practical creative training and project talent/);
  assert.match(opening, /href="\/partnerships"[^>]*>Partner with us/);
  assert.match(opening, /href="\/training"[^>]*>Explore training/);
  assert.match(opening, /<img[^>]+alt="[^"]{10,}"/);
});

const allPages = ['/', '/training', '/find-talent', '/partnerships', '/about-us', '/contact', '/guides/creative-project-brief', '/site-map'];

test('every page has a visible Home link in the main navigation, marked current on the homepage', async () => {
  for (const path of allPages) {
    const html = await (await fetch(base + path)).text();
    const nav = html.match(/<nav[^>]*aria-label="Main navigation"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
    const home = nav.match(/<a[^>]*href="\/"[^>]*>Home<\/a>/)?.[0];
    assert.ok(home, `${path}: no Home link`);
    assert.equal(/aria-current="page"/.test(home), path === '/', `${path}: Home current state`);
    if (path !== '/') assert.match(html, /<nav[^>]*aria-label="Breadcrumb"[^>]*><a href="\/">Home<\/a>/, `${path}: breadcrumb`);
  }
});

test('photos are shown without captions and every image has alt text', async () => {
  for (const path of allPages) {
    const html = await (await fetch(base + path)).text();
    assert.doesNotMatch(html, /<figcaption\b/, `${path}: caption found`);
    for (const img of html.match(/<img\b[^>]*>/g) ?? []) assert.match(img, /alt="[^"]+"/, `${path}: image without alt`);
  }
});

test('scroll reveals only hide content once scripting is confirmed, and reduced motion shows everything', async () => {
  const css = await (await fetch(base + '/')).text().then(async html => {
    const sheets = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(m => m[1]);
    return (await Promise.all(sheets.map(async href => (await fetch(base + href)).text()))).join('\n');
  });
  const hiding = [...css.matchAll(/([^{}]*\[data-reveal\][^{}]*)\{[^}]*opacity:\s*0/g)].map(m => m[1].trim());
  assert.ok(hiding.length > 0, 'expected a reveal rule');
  for (const selector of hiding) assert.match(selector, /^\.js /, `reveal hidden without .js: ${selector}`);
  assert.match(css, /prefers-reduced-motion:\s*reduce\)\{[\s\S]*?\.js \[data-reveal\]\{opacity:1/);
});

test('fonts and photos are cached by browsers and HTTPS is enforced', async () => {
  const font = await fetch(base + '/fonts/manrope-latin.woff2');
  assert.match(font.headers.get('cache-control') ?? '', /max-age=31536000/);
  const photo = await fetch(base + '/photos/nairobi-desk-1152.webp');
  assert.match(photo.headers.get('cache-control') ?? '', /max-age=2592000/);
  assert.match((await fetch(base + '/')).headers.get('strict-transport-security') ?? '', /max-age=63072000/);
});
