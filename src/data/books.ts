/**
 * /books/ に載せる本と講座。会社の本の棚として見せ、著者はその中の1人として出す。
 * 書名・刊行日・言語は kenimoto.dev の src/content/books/<lang>/*.md (kindle_url があるもの) から写した (2027-01-01)。
 * 1冊ずつの紹介は著者のサイト (kenimoto.dev) に任せ、ここでは棚と著者までにする。
 * 著者が増えたら authors と books に足せば、棚と著者の段の両方に出る。
 */

export type Lang = 'ja' | 'en' | 'pt' | 'es';

export const LANG_LABELS: Record<Lang, string> = { ja: '日本語', en: '英語', pt: 'ポルトガル語', es: 'スペイン語' };

export interface Author {
  /** /members/<slug>/ と同じ。名刺の QR が指すので変えない */
  slug: string;
  name: string;
  /** 1冊ずつの紹介がある著者のサイト */
  site: { label: string; books: string };
}

export const authors: Author[] = [
  { slug: 'ken-imoto', name: '井本 賢', site: { label: 'kenimoto.dev', books: 'https://kenimoto.dev/ja/books/' } },
];

export interface Theme {
  id: string;
  title: string;
}

export const themes: Theme[] = [
  { id: 'agent', title: 'AI エージェントを仕事に使う' },
  { id: 'llmo', title: 'AI 検索に見つけてもらう' },
  { id: 'local', title: 'ローカル LLM を動かす' },
  { id: 'data', title: 'データと安全' },
  { id: 'human', title: 'AI っぽさと人の感じ方' },
  { id: 'craft', title: 'エンジニアの仕事' },
];

export interface Book {
  /** 著者のサイトの /ja/books/<slug>/ */
  slug: string;
  title: string;
  theme: string;
  author: string;
  published: string;
  /** Kindle で出ている言語 (日本語版が先) */
  langs: Lang[];
  /** public/images/books/ の表紙 (幅 400) */
  cover: string;
  /** 出版社から出した本だけ */
  publisher?: string;
}

export const books: Book[] = [
  { slug: 'harness-engineering-guide', title: 'ハーネス・エンジニアリング', theme: 'agent', author: 'ken-imoto', published: '2026-03-15', langs: ["ja", "en", "pt", "es"], cover: 'harness-engineering-guide.jpg' },
  { slug: 'claude-code-mastery', title: '実践Claude Code', theme: 'agent', author: 'ken-imoto', published: '2025-09-01', langs: ["ja", "en", "pt", "es"], cover: 'claude-code-mastery.jpg' },
  { slug: 'harness-code-review', title: 'AIコードレビューを仕組み化する技術', theme: 'agent', author: 'ken-imoto', published: '2026-04-01', langs: ["ja", "en", "pt"], cover: 'harness-code-review.jpg' },
  { slug: 'context-engineering', title: 'LLMを「嘘つき」から「専門家」に変える技術', theme: 'agent', author: 'ken-imoto', published: '2026-02-15', langs: ["ja", "en", "pt", "es"], cover: 'context-engineering.jpg' },
  { slug: 'llmo-ai-search-optimization', title: 'LLMO実践ガイド', theme: 'llmo', author: 'ken-imoto', published: '2026-02-20', langs: ["ja", "en"], cover: 'llmo.jpg' },
  { slug: 'llmo-quickstart', title: 'LLMOクイックスタート', theme: 'llmo', author: 'ken-imoto', published: '2026-04-10', langs: ["ja", "en", "pt"], cover: 'llmo-quickstart.jpg' },
  { slug: 'store-owner-ai-meo-llmo', title: 'AIに選ばれる店をつくる', theme: 'llmo', author: 'ken-imoto', published: '2026-06-03', langs: ["ja"], cover: 'store-owner-ai-meo-llmo.jpg' },
  { slug: 'local-llm-step-routing', title: 'ローカルLLMで足りる仕事、Claude Codeに任せる仕事', theme: 'local', author: 'ken-imoto', published: '2026-10-01', langs: ["ja", "en"], cover: 'local-llm-step-routing.jpg' },
  { slug: 'local-llm-qwen-4070', title: 'RTX 4070でQwen 35Bを2.8倍速くする', theme: 'local', author: 'ken-imoto', published: '2026-07-03', langs: ["ja"], cover: 'local-llm-qwen-4070.jpg' },
  { slug: 'nanochat-code-reading', title: '8000行でわかる大規模言語モデル', theme: 'local', author: 'ken-imoto', published: '2026-07-31', langs: ["ja"], cover: 'nanochat-code-reading.jpg' },
  { slug: 'knowledge-graph-practical-guide', title: 'ナレッジグラフ活用大全', theme: 'data', author: 'ken-imoto', published: '2026-04-28', langs: ["ja", "en", "pt"], cover: 'knowledge-graph-practical-guide.jpg' },
  { slug: 'mcp-security-practice', title: 'MCP実践セキュリティ', theme: 'data', author: 'ken-imoto', published: '2026-10-16', langs: ["ja"], cover: 'mcp-security-impress.jpg', publisher: 'インプレス（OnDeck Books）' },
  { slug: 'ai-slop-escape-guide', title: 'なぜAI生成UIは全部青いのか', theme: 'human', author: 'ken-imoto', published: '2026-03-22', langs: ["ja"], cover: 'ai-slop-escape-guide.jpg' },
  { slug: 'ai-text-slop-escape', title: 'AIくさい文章から脱出する技術', theme: 'human', author: 'ken-imoto', published: '2026-08-23', langs: ["ja"], cover: 'ai-text-slop-escape.jpg' },
  { slug: 'voice-ai-300ms-ux', title: '音声AIの300ms', theme: 'human', author: 'ken-imoto', published: '2026-04-25', langs: ["ja", "en"], cover: 'voice-ai-300ms-ux.jpg' },
  { slug: 'engineer-it-quotes', title: 'エンジニアリング100の言葉', theme: 'craft', author: 'ken-imoto', published: '2026-05-01', langs: ["ja", "en", "pt"], cover: 'engineer-it-quotes.jpg' },
  { slug: 'engineer-psychology-tricks', title: 'エンジニアの心理トリック大全', theme: 'craft', author: 'ken-imoto', published: '2026-05-20', langs: ["ja", "en", "pt"], cover: 'engineer-psychology-tricks.jpg' },
];

export interface Course {
  title: string;
  platform: string;
  author: string;
  status: string;
  summary: string;
  url: string;
}

export const courses: Course[] = [
  {
    title: '実践Advanced RAG',
    platform: 'Coloso 録画講座',
    author: 'ken-imoto',
    status: '予約販売中（動画の公開は2027年3月12日から）',
    summary: '架空の会社の社内文書を題材に、RAG の評価、検索の改善、ナレッジグラフ、GraphRAG まで、作って測って直しながら進める全25講。',
    url: 'https://kenimoto.dev/ja/courses/advanced-rag/',
  },
];

export const bookUrl = (b: Book) => `https://kenimoto.dev/ja/books/${b.slug}/`;
export const editionCount = books.reduce((n, b) => n + b.langs.length, 0);
