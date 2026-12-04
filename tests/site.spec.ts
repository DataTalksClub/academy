import { test, expect } from '@playwright/test';
import { TRACKS, mockApi } from './helpers';

const PAGES = ['', ...TRACKS.map((t) => `${t}/`), 'sessions/', 'sessions/materials/', 'leitbild/', 'privacy/', 'impressum/'];

test('7. no third-party requests, no cookies, empty storage', async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const foreign: string[] = [];
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (u.protocol.startsWith('http') && u.origin !== origin && u.origin !== 'http://localhost:8787') foreign.push(r.url());
  });
  await mockApi(page);
  for (const p of PAGES) {
    await page.goto(p);
    await page.waitForLoadState('networkidle');
  }
  expect(foreign).toEqual([]);
  expect(await page.context().cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test('8. footer links to privacy and impressum work on every page', async ({ page, baseURL }) => {
  const path = new URL(baseURL!).pathname;
  await mockApi(page);
  for (const p of PAGES) {
    for (const [name, h1] of [['Privacy', 'Privacy'], ['Impressum', 'Impressum']]) {
      await page.goto(p);
      const link = page.locator('footer').getByRole('link', { name, exact: true });
      await expect(link).toHaveAttribute('href', new RegExp(`^${path}${name.toLowerCase()}/`));
      await link.click();
      await expect(page.locator('h1')).toHaveText(h1);
    }
  }
});

test('assets and logo load under the base path', async ({ page }) => {
  const bad: string[] = [];
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('8787')) bad.push(`${r.status()} ${r.url()}`);
  });
  await mockApi(page);
  for (const p of PAGES) {
    await page.goto(p);
    await page.waitForLoadState('networkidle');
  }
  expect(bad).toEqual([]);
});

test('9. nothing overflows horizontally at 390px', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await mockApi(page);
  for (const p of PAGES) {
    await page.goto(p);
    await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
    const w = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, i: window.innerWidth }));
    expect(w.s, p).toBeLessThanOrEqual(w.i);
  }
});

test('home page links to both landings and shows both tracks', async ({ page }) => {
  await mockApi(page);
  await page.goto('');
  await expect(page.locator('[data-track-panel]')).toHaveCount(2);
  for (const t of TRACKS) await expect(page.locator(`[data-track-panel=${t}] a.btn`)).toHaveAttribute('href', new RegExp(`${t}/`));
});

test('home page track click logs /click/<track> pv event with utms', async ({ page }) => {
  const api = await mockApi(page);
  await page.goto('?utm_source=meta&utm_medium=paid&utm_campaign=nov&utm_content=var1');
  await page.locator('[data-track-click="agentic-engineering"]').click();
  await expect(page).toHaveURL(/agentic-engineering\//);
  const clickPv = api.pvs.find((r) => r.postDataJSON().page === '/click/agentic-engineering');
  expect(clickPv).toBeTruthy();
  expect(clickPv!.postDataJSON()).toMatchObject({
    page: '/click/agentic-engineering',
    utm_source: 'meta',
    utm_medium: 'paid',
    utm_campaign: 'nov',
    utm_content: 'var1',
  });
});

test('meta: canonical, og image, lang', async ({ page }) => {
  await mockApi(page);
  await page.goto(`${TRACKS[0]}/`);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /agentic-engineering\/$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\/agentic-engineering\.png$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto('impressum/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('rendered marketing pages have no dashes, disclaimers, or internal markers', async ({ page }) => {
  await mockApi(page);
  const marketingPages = ['', ...TRACKS.map((t) => `${t}/`), 'sessions/', 'sessions/materials/'];
  for (const p of marketingPages) {
    await page.goto(p);
    await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
    const text = await page.locator('body').innerText();
    const title = await page.title();
    const desc = (await page.locator('meta[name="description"]').getAttribute('content')) || '';
    const alts = await page.locator('img[alt]').evaluateAll((imgs) => imgs.map((i) => i.getAttribute('alt') || '').join(' '));
    const combined = `${title}\n${desc}\n${alts}\n${text}`;
    expect(combined, `${p}: em/en dash`).not.toMatch(/[—–]/);
    expect(combined, `${p}: spaced hyphen`).not.toMatch(/ - /);
    expect(combined, `${p}: middle dot`).not.toContain('·');
    expect(combined, `${p}: semicolon`).not.toContain(';');
    expect(combined, `${p}: disclaimer phrase`).not.toMatch(
      /cannot guarantee|can't promise|won't promise|nobody can promise|no placement promises|not a job placement/i,
    );
    expect(combined, `${p}: internal marker`).not.toMatch(
      /PLACEHOLDER|TODO|FIXME|\bt\d+u\b|\bAC\d+\b|candidate track|software factory|configured factory|SPEC\.md|\b\d+\s*UE\b|ad-hoc prompting|disciplined engineering/i,
    );
  }
});

test('AZAV, length and location copy stays positive and consistent', async ({ page }) => {
  await mockApi(page);
  for (const p of ['', ...TRACKS.map((t) => `${t}/`)]) {
    await page.goto(p);
    await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
    const desc = (await page.locator('meta[name="description"]').getAttribute('content')) || '';
    const combined = `${await page.title()}\n${desc}\n${await page.locator('body').innerText()}`;
    for (const banned of [
      'Approval is still pending',
      "decides on each person's voucher individually",
      'has not been granted yet',
      "the Agentur decides each person's case",
      '12 to 16 weeks',
      '16 weeks',
      '16-week',
      'Weeks 13 to 16',
      'Not decided yet',
    ]) {
      expect(combined, `${p}: ${banned}`).not.toContain(banned);
    }
  }
  for (const t of TRACKS) {
    await page.goto(`${t}/`);
    await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
    const text = await page.locator('body').innerText();
    expect(text, t).toContain('Full-time, live, 3 months (13 weeks)');
    expect(text, t).toContain('for 3 months (13 weeks)');
    expect(text, t).toContain('Designed for Bildungsgutschein funding (AZAV), coming soon.');
    expect(text, t).not.toContain('9,000');
    expect(text, t).not.toContain('10,000');
    expect(text.match(/Berlin or live online/g)?.length, t).toBeGreaterThanOrEqual(2);
  }
  await page.goto('sessions/');
  const sessionsText = await page.locator('body').innerText();
  expect(sessionsText).toContain('Designed for Bildungsgutschein funding (AZAV), coming soon.');
});

test('sitemap.xml and robots.txt list all public pages under the base path', async ({ request, baseURL }) => {
  const { origin, pathname: path } = new URL(baseURL!);
  const sitemapRes = await request.get('sitemap.xml');
  expect(sitemapRes.status()).toBe(200);
  const sitemap = await sitemapRes.text();
  for (const p of ['', ...TRACKS.map((t) => `${t}/`), 'sessions/', 'bildungsgutschein/', 'leitbild/', 'privacy/', 'impressum/']) {
    expect(sitemap).toContain(`<loc>${origin}${path}${p}</loc>`);
  }
  expect(sitemap).not.toContain('/sessions/materials/');

  const robotsRes = await request.get('robots.txt');
  expect(robotsRes.status()).toBe(200);
  const robots = await robotsRes.text();
  expect(robots).toContain(`Sitemap: ${origin}${path}sitemap.xml`);
});

test('home waitlist requires payment plan, submits chosen program, and canonical facts are visible', async ({ page }) => {
  const api = await mockApi(page);
  await page.goto('');
  await expect(page.locator('#facts')).toContainText('Start: April 2027');
  await expect(page.locator('#funding')).toContainText('Designed for Bildungsgutschein funding (AZAV), coming soon.');
  await page.selectOption('[name=program]', 'ai-engineering');
  await page.fill('#email-hero', 'dev+test@dtcdev.click');
  await page.click('#signup-hero button[type=submit]');
  await expect(page.locator('#signup-hero [data-error=payment_plan]')).toBeVisible();
  expect(api.signups).toHaveLength(0);

  await page.selectOption('#payment-plan-hero', 'Self-funded');
  await page.click('#signup-hero button[type=submit]');
  await expect(page.locator('#signup-hero [data-success]')).toBeVisible();
  expect(api.signups[0].postDataJSON()).toMatchObject({
    track: 'ai-engineering',
    payment_plan: 'Self-funded',
  });
});

test('German bildungsgutschein page returns 200 with self canonical and canonical German copy', async ({ page, baseURL }) => {
  const { origin, pathname: path } = new URL(baseURL!);
  const res = await page.goto('bildungsgutschein/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}${path}bildungsgutschein/`);
  await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute(
    'href',
    `${origin}${path}bildungsgutschein/`,
  );
  const text = await page.locator('body').innerText();
  expect(text).toContain('Förderung per Bildungsgutschein (AZAV) in Kürze.');
  expect(text).toContain('DataTalks.Club Academy bietet zwei Vollzeit-Weiterbildungen auf Englisch');
});

test('Leitbild page returns 200, has official German text, marked English translation, signed PDF, and footer link', async ({
  page,
  request,
  baseURL,
}) => {
  const { origin, pathname: path } = new URL(baseURL!);
  await mockApi(page);
  await page.goto('');
  const footerLink = page.locator('footer').getByRole('link', { name: 'Leitbild / Quality', exact: true });
  await expect(footerLink).toHaveAttribute('href', `${path}leitbild/`);
  await footerLink.click();

  await expect(page).toHaveURL(`${origin}${path}leitbild/`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}${path}leitbild/`);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveText('Unternehmensleitbild');

  const deText = await page.locator('#deutsch').innerText();
  expect(deText).toContain('DataTalks.Club, Inhaber Alexey Grigorev — Anlage A zum QM-Handbuch');
  expect(deText).toContain('Mit der DataTalks.Club Academy bieten wir geförderte berufliche Weiterbildung nach SGB III an.');
  expect(deText).toContain('Wir versprechen keine Vermittlung, sondern beste Vorbereitung.');
  expect(deText).toContain('Berlin, den 30.11.2026');
  expect(deText).toContain('Alexey Grigorev, Inhaber');

  const enSection = page.locator('#english');
  await expect(enSection).toHaveAttribute('lang', 'en');
  const enText = await enSection.innerText();
  expect(enText).toContain('English translation (for information only).');
  expect(enText).toContain('binding version');
  expect(enText).toContain('Labor market integration is our goal.');

  const pdfLink = page.locator(`a[href="${path}documents/leitbild-2026-11-30.pdf"]`).first();
  await expect(pdfLink).toBeVisible();
  const pdfRes = await request.get('documents/leitbild-2026-11-30.pdf');
  expect(pdfRes.status()).toBe(200);
  expect(pdfRes.headers()['content-type']).toContain('application/pdf');
});
