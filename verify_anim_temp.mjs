import { chromium } from 'playwright';

const base = 'http://localhost:3000';
const browser = await chromium.launch();
try {
  const routes = [
    { path: '/', expected: 'home' },
    { path: '/nepal-treks', expected: 'listing' },
    { path: '/nepal-treks/everest-base-camp-trek', expected: 'detail' },
    { path: '/about', expected: 'editorial' },
    { path: '/contact', expected: 'contact' },
  ];
  const results = {};
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  for (const r of routes) {
    const res = await page.goto(`${base}${r.path}`, { waitUntil: 'load', timeout: 60000 });
    const anim = await page.evaluate(() => document.getElementById('main')?.getAttribute('data-page-anim'));
    results[r.path] = { status: res?.status(), anim, matched: anim === r.expected };
  }
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
