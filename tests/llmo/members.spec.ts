import { test, expect } from '@playwright/test';

test.describe('メンバーページ', () => {
  test('名刺のQRの飛び先 /members/ken-imoto/ が開ける', async ({ page }) => {
    const res = await page.goto('/members/ken-imoto/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('井本 賢');
    await expect(page.locator('a[href="mailto:imoto@propel-lab.co.jp"]')).toBeVisible();
  });

  test('ProfilePage の JSON-LD が代表者を指す', async ({ page }) => {
    await page.goto('/members/ken-imoto/');
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const profile = blocks.map((b) => JSON.parse(b)).find((d) => d['@type'] === 'ProfilePage');
    expect(profile?.mainEntity?.['@id']).toBe('https://propel-lab.co.jp/#founder');
  });

  test('画像がすべて読み込める', async ({ page, request }) => {
    await page.goto('/members/ken-imoto/');
    const srcs = await page.locator('main img').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).getAttribute('src')!));
    for (const src of srcs) {
      expect((await request.get(src)).status(), src).toBe(200);
    }
  });

  test('/members/ と /company/ から個人ページへリンクがある', async ({ page }) => {
    for (const path of ['/members/', '/company/']) {
      await page.goto(path);
      await expect(page.locator('main a[href="/members/ken-imoto/"]').first()).toBeVisible();
    }
  });
});
