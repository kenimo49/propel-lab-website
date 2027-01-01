import { url } from '../helpers';
import { test, expect } from '@playwright/test';

test.describe('URL.md パターン', () => {
  test('/company.md がMarkdownで返る', async ({ request }) => {
    const res = await request.get(url('/company.md'));
    expect(res.status()).toBe(200);
    const contentType = res.headers()['content-type'];
    expect(contentType).toContain('text/markdown');
    const text = await res.text();
    expect(text).toContain('Propel-Lab');
  });

  test('/company.md に3本の事業があり、外した事業がない', async ({ request }) => {
    const res = await request.get(url('/company.md'));
    const text = await res.text();
    for (const w of ['技術サポート', '自社プロダクト', '技術書・講座']) expect(text).toContain(w);
    for (const w of ['Yureru', 'LearningMate', 'AutoCrew', 'AI-Loop', '次世代']) expect(text).not.toContain(w);
  });

  test('/faq.md がMarkdownで返る', async ({ request }) => {
    const res = await request.get(url('/faq.md'));
    expect(res.status()).toBe(200);
    const text = await res.text();
    expect(text).toContain('FAQ');
  });
});
