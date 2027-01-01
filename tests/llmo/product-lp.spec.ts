import { url } from '../helpers';
import { test, expect } from '@playwright/test';

const LP_IDS = ['kotoishi', 'kusamitori', 'kujitenbin', 'mypcrig', 'kaoriq', 'legacydram'];

test.describe('自社プロダクトの LP (/products/<id>/)', () => {
  test('くじ天秤の LP: 200 が返り、売却検討中の札があり、数字に日付が付いている', async ({ page }) => {
    const res = await page.goto(url('/products/kujitenbin/'));
    expect(res?.status()).toBe(200);

    await expect(page.locator('[data-product-status="for-sale"]')).toHaveText('売却検討中');

    // 数字の欄はどれも、期間 (YYYY年M月D日〜) を横に持つ
    const tiles = page.locator('[data-metric]');
    const count = await tiles.count();
    expect(count).toBeGreaterThanOrEqual(5);
    for (let i = 0; i < count; i++) {
      await expect(tiles.nth(i).locator('[data-metric-period]')).toHaveText(/\d{4}年\d{1,2}月\d{1,2}日〜/);
    }
  });

  for (const id of LP_IDS) {
    test(`${id} の LP: 数字の欄は日付か「未計測」のどちらかを持つ`, async ({ page }) => {
      const res = await page.goto(url(`/products/${id}/`));
      expect(res?.status()).toBe(200);
      const tiles = page.locator('[data-metric]');
      const count = await tiles.count();
      expect(count).toBe(5);
      for (let i = 0; i < count; i++) {
        const tile = tiles.nth(i);
        const hasPeriod = (await tile.locator('[data-metric-period]').count()) > 0;
        if (hasPeriod) {
          await expect(tile.locator('[data-metric-period]')).toHaveText(/^\d{4}年\d{1,2}月\d{1,2}日/);
        } else {
          await expect(tile).toContainText('未計測');
        }
      }
    });
  }

  test('売却しないプロダクトには、譲渡の札と段を出さない', async ({ page }) => {
    await page.goto(url('/products/mypcrig/'));
    await expect(page.locator('[data-product-status]')).toHaveCount(0);
    await expect(page.locator('#deal')).toHaveCount(0);
    await expect(page.getByRole('link', { name: '譲渡の相談' })).toHaveCount(0);
  });

  test('トップの自社プロダクトのカードは、どれも自社の LP へ送る', async ({ page }) => {
    await page.goto(url('/'));
    for (const id of LP_IDS) {
      await expect(page.locator(`#products a[href$="/products/${id}/"]`)).toHaveCount(1);
    }
  });
});
