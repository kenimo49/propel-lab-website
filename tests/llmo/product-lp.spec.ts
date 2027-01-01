import { url } from '../helpers';
import { test, expect } from '@playwright/test';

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
});
