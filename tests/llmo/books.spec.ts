import { test, expect } from '@playwright/test';

test.describe('技術書・講座 /books/', () => {
  test('著者のカードが名刺の QR と同じ /members/ken-imoto/ へ送る', async ({ page }) => {
    const res = await page.goto('/books/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('#authors a[href="/members/ken-imoto/"]')).toBeVisible();
  });

  test('目録の書名はすべて著者のサイトの本のページへ送り、著者名が付く', async ({ page }) => {
    await page.goto('/books/');
    const rows = page.locator('#catalog tbody tr:has(td)');
    const n = await rows.count();
    expect(n).toBeGreaterThanOrEqual(17);
    for (let i = 0; i < n; i++) {
      const row = rows.nth(i);
      await expect(row.locator('a').first()).toHaveAttribute('href', /^https:\/\/kenimoto\.dev\/ja\/books\/[a-z0-9-]+\/$/);
      await expect(row.locator('td').nth(2)).toHaveText('井本 賢');
    }
  });

  test('講座に講師の名前が出る', async ({ page }) => {
    await page.goto('/books/');
    await expect(page.locator('#courses')).toContainText('講師: 井本 賢');
  });

  test('表紙の画像がすべて読み込める', async ({ page, request }) => {
    await page.goto('/books/');
    const srcs = await page.locator('main img').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).getAttribute('src')!));
    for (const src of [...new Set(srcs)]) {
      expect((await request.get(src)).status(), src).toBe(200);
    }
  });

  test('トップの棚とメンバーのページから /books/ へリンクがある', async ({ page }) => {
    for (const path of ['/', '/members/ken-imoto/']) {
      await page.goto(path);
      await expect(page.locator('main a[href="/books/"]').first()).toBeVisible();
    }
  });

  test('CollectionPage の JSON-LD に本が並び、著者が代表者を指す', async ({ page }) => {
    await page.goto('/books/');
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const col = blocks.map((b) => JSON.parse(b)).find((d) => d['@type'] === 'CollectionPage');
    const items = col?.mainEntity?.itemListElement ?? [];
    expect(items.length).toBeGreaterThanOrEqual(17);
    expect(items[0].item.author['@id']).toBe('https://propel-lab.co.jp/#founder');
  });
});
