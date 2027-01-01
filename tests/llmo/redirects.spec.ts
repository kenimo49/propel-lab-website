import { url } from '../helpers';
import { test, expect } from '@playwright/test';

// 2027-01 に外した事業・一覧のページは、外から貼られたリンクを 404 にしないよう転送ページを置いている
const REDIRECTS: [string, string][] = [
  ['/yureru/', '/'],
  ['/learningmate/', '/'],
  ['/services/', '/#support'],
  ['/products/', '/#products'],
  ['/llmo-audit-pilot/', '/products/legacydram/'],
];

test.describe('外したページの転送', () => {
  for (const [from, to] of REDIRECTS) {
    test(`${from} は ${to} へ転送し、検索に出さない`, async ({ request }) => {
      const res = await request.get(url(from));
      expect(res.status()).toBe(200);
      const html = await res.text();
      expect(html).toContain('<meta name="robots" content="noindex"');
      expect(html).toMatch(new RegExp(`http-equiv="refresh" content="0; url=${to.replace(/[/#]/g, '\\$&')}"`));
    });
  }

  test('外したページの .md は出さない', async ({ request }) => {
    for (const p of ['/yureru.md', '/learningmate.md', '/services.md', '/products.md']) {
      const res = await request.get(url(p));
      expect(res.status(), p).toBe(404);
    }
  });
});
