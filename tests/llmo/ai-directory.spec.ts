import { url } from '../helpers';
import { test, expect } from '@playwright/test';

test.describe('/ai/ ディレクトリ検証', () => {
  test('/ai/company.md が200で返る', async ({ request }) => {
    const res = await request.get(url('/ai/company.md'));
    expect(res.status()).toBe(200);
  });

  test('/ai/company.md に会社情報が含まれる', async ({ request }) => {
    const res = await request.get(url('/ai/company.md'));
    const text = await res.text();
    expect(text).toContain('Propel-Lab');
    expect(text).toContain('福岡');
  });

  test('/ai/products.md が200で返る', async ({ request }) => {
    const res = await request.get(url('/ai/products.md'));
    expect(res.status()).toBe(200);
  });

  test('/ai/products.md に3本の事業があり、外した事業がない', async ({ request }) => {
    const res = await request.get(url('/ai/products.md'));
    const text = await res.text();
    for (const w of ['技術サポート', '自社プロダクト', '技術書・講座', '/products/kujitenbin/']) expect(text).toContain(w);
    for (const w of ['LearningMate', 'AI-Loop', 'AutoCrew', 'Yureru']) expect(text).not.toContain(w);
  });
});
