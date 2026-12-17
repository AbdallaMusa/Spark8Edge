import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';
const domain = 'https://www.spark8edge.co.ke';
const routes = ['/', '/training', '/find-talent', '/partnerships', '/about-us', '/contact', '/guides/creative-project-brief'];
const legacy = [['/youth-hub', '/training', 'application-form'], ['/organization', '/find-talent', 'consultation-form']];

async function page(path) {
  const response = await fetch(base + path, { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  return response.text();
}

test('old learning and organisation URLs redirect in one hop and retain their anchor targets', async () => {
  for (const [from, to, anchor] of legacy) {
    const response = await fetch(`${base}${from}?ref=test`, { redirect: 'manual' });
    assert.equal(response.status, 308, from);
    const target = new URL(response.headers.get('location'), base);
    assert.equal(target.pathname, to);
    assert.equal(target.search, '?ref=test');
    assert.match(await page(to), new RegExp(`id="${anchor}"`));
  }
});

test('XML sitemap lists only the seven canonical pages; visitors can use the linked human sitemap', async () => {
  const xml = await page('/sitemap.xml');
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(listed.sort(), routes.map(path => domain + path).sort());
  for (const path of routes) {
    const canonical = (await page(path)).match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical, path);
    assert.equal(new URL(canonical).href, domain + path);
  }
  const html = await page('/site-map');
  assert.match(html, /name="robots" content="noindex, follow"/);
  for (const path of routes) assert.ok(html.includes(`href="${path}"`), path);
  assert.match(await page('/'), /href="\/site-map"/);
});

test('each offer page links to accessible section targets near the start of the page', async () => {
  for (const path of ['/training', '/find-talent', '/partnerships']) {
    const html = await page(path);
    const navigation = html.match(/<nav[^>]*aria-label="On this page"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(navigation, path);
    const anchors = [...navigation.matchAll(/href="#([^"]+)"/g)].map(item => item[1]);
    assert.ok(anchors.length >= 3, path);
    for (const anchor of anchors) assert.ok(html.includes(`id="${anchor}"`), `${path}#${anchor}`);
  }
});

test('contact has three audience-specific WhatsApp drafts and no on-site form', async () => {
  const html = await page('/contact');
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const links = [...main.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(m => new URL(m[1]).searchParams.get('text'));
  for (const intent of ['training','talent','partnership']) assert.ok(links.some(text => text?.includes(intent)), intent);
  assert.doesNotMatch(main, /<form\b/);
});

test('organisation with a brief can message directly; one without a brief can download the template', async () => {
  const html = await page('/find-talent');
  const composer = html.match(/<section[^>]*id="consultation-form"[\s\S]*?<\/section>/)?.[0] ?? '';
  const link = composer.match(/href="(https:\/\/wa\.me\/[^"]+)"/)?.[1];
  assert.match(new URL(link ?? 'https://example.com').searchParams.get('text') ?? '', /looking for talent/);
  assert.match(html, /href="\/guides\/creative-project-brief"/);
  assert.match(await page('/guides/creative-project-brief'), /href="\/downloads\/creative-project-brief\.txt"/);
  const download = await fetch(base + '/downloads/creative-project-brief.txt');
  assert.equal(download.status, 200);
  assert.match(download.headers.get('content-type'), /^text\/plain/);
});
