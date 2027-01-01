/** Schema.org entity fragments. Imported by pages via `slot="head"`. */

export const serviceSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-learningmate',
    name: 'LearningMate',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: '教育コンテンツ',
    description: 'LLM活用の教育コンテンツ企画・制作・販売',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kaoriq',
    name: 'KaoriQ',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: '香水選びのメディア',
    description:
      '5問の診断で自分の香りのタイプが分かり、香水の選び方・贈り方の記事を読めるメディア。記事の企画、執筆、公開は AI が回している',
    url: 'https://kaoriq.com/',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-mypcrig',
    name: 'mypcrig',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'PC・GPU 選びのメディア',
    description:
      '用途ごとに PC と GPU の選び方を載せるメディア。記事の企画、執筆、公開と、検索とアクセスを見た次の企画は AI が回している',
    url: 'https://mypcrig.com/',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-legacydram',
    name: 'legacydram',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'ウイスキーを人物から読むメディア',
    description:
      'ウイスキーの銘柄を、蒸留所をつくった人・ブレンダーの決断から読み解くメディア（日本語・英語）。記事の企画、執筆、公開は AI が回している',
    url: 'https://legacydram.com/',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-yureru',
    name: 'Yureru',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: '音楽・クリエイティブ',
    description: '感動の構造化と音楽化プロジェクト',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kusamitori',
    name: 'kusamitori',
    alternateName: '臭み取り',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: '文章チェック Web アプリ',
    description:
      '貼った日本語の文章（8,000字まで）から「AIっぽく読まれる所」を見つけ、1件ずつ理由・根拠（強さのラベルつき）・直し方を示す無料の Web アプリ。AI が書いたかの判定はしない。貼った文章はブラウザの外に出さない',
    url: 'https://kusamitori.com/',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kujitenbin',
    name: 'くじ天秤',
    alternateName: 'kujitenbin',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: '宝くじの期待値比較 Web アプリ',
    description:
      '「当てない、比べる」宝くじの期待値比較 Web アプリ（無料）。当選確率は上がらないと明記し、ジャンボ系5種とミニの2022〜2026年の期待値と確率を比べて、買う回を決める材料を出す。等級表は総務省の公開データ',
    url: 'https://kujitenbin.com/',
    inLanguage: 'ja',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kotoishi',
    name: 'コトイシ',
    alternateName: 'kotoishi',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'エンジニアの法則・名言辞典',
    description:
      'エンジニアが仕事で出会う法則・原則・名言を、1つずつ出典までさかのぼって確かめ、確かめたものだけを載せる無料の辞典サイト。確かめた日と原典の場所を書き、本人が言っていない言葉は誰の言葉かまで書く。日本語・英語・ポルトガル語・スペイン語の4言語',
    url: 'https://kotoishi.com/',
    inLanguage: 'ja',
  },
];

/** English Service entities for /en/. Same @id as the JP set (one entity, language-tagged). */
export const serviceSchemasEn = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-learningmate',
    name: 'LearningMate',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'Educational Content & Publishing',
    description: 'Planning, producing, and selling educational content focused on LLM technologies.',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kaoriq',
    name: 'KaoriQ',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'AI-Driven E-Commerce Automation',
    description:
      'Autonomous e-commerce operations powered by LLM agents — content generation, SEO/LLMO, and product curation, fully automated.',
    url: 'https://kaoriq.com/',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-mypcrig',
    name: 'mypcrig',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'AI-Driven Content Media',
    description:
      'Autonomous PC-selection media powered by LLM agents, with a GA4 and Search Console feedback loop and daily auto-publishing.',
    url: 'https://mypcrig.com/',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-legacydram',
    name: 'legacydram',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'AI-Driven Curation Media',
    description:
      'Autonomous whisky curation media powered by LLM agents, distilled through an engineer\'s lens with a people-first editorial policy.',
    url: 'https://legacydram.com/',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-yureru',
    name: 'Yureru',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'Music & Creative',
    description: 'A music project that captures fleeting emotional moments through music, words, and visuals.',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kusamitori',
    name: 'kusamitori',
    alternateName: '臭み取り',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'Japanese writing checker web app',
    description:
      'A free web app that finds the parts of pasted Japanese text (up to 8,000 characters) likely to read as AI-written, and shows for each one why it reads that way, the evidence (with a strength label), and how to fix it. It does not judge whether AI wrote the text, and the pasted text never leaves the browser.',
    url: 'https://kusamitori.com/',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kujitenbin',
    name: 'Kujitenbin',
    alternateName: 'くじ天秤',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'Lottery expected-value comparison web app',
    description:
      'A free web app built on "compare, don\'t chase a win": it states that it does not raise the odds of winning, and compares the expected value and probabilities of Japan\'s five Jumbo lotteries and their Mini editions (2022–2026) to help decide which draw to buy. Prize tables come from public data of the Ministry of Internal Affairs and Communications.',
    url: 'https://kujitenbin.com/',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://propel-lab.co.jp/#service-kotoishi',
    name: 'Kotoishi',
    alternateName: 'コトイシ',
    provider: { '@id': 'https://propel-lab.co.jp/#org' },
    serviceType: 'Dictionary of engineering laws and quotes',
    description:
      'A free dictionary of the laws, principles, and quotes engineers run into at work. Each entry is traced back to its original source and published only once verified, noting when it was checked and where the source can be found; for sayings the credited person never said, it names who actually said them. The site is in Japanese, English, Portuguese, and Spanish, with the first entries in Japanese.',
    url: 'https://kotoishi.com/',
    inLanguage: 'en',
  },
];

/** LLMO診断・実装伴走 (LLM最適化コンサルティング、3 Tier)。事業#1の実体として home/products/services/llmo-audit が参照する。代表オファーは Tier 1 診断レポート(¥98,000・offers.url=/llmo-audit/)。 */
export const llmoAuditServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://propel-lab.co.jp/#service-llmo-audit',
  name: 'LLMO診断・実装伴走',
  serviceType: 'LLMO監査・AI検索可視性診断',
  provider: { '@id': 'https://propel-lab.co.jp/#org' },
  description:
    '無料OSSのllmo-checkerから、AI検索（Perplexity/Claude/Gemini/ChatGPT）での引用実測とP0/P1/P2優先度付き改善ロードマップを2週間で納品するLLMO診断レポート（¥98,000）、月次の実装伴走までを範囲固定・商談なしで提供するLLM最適化コンサルティング。',
  url: 'https://propel-lab.co.jp/services/',
  areaServed: 'JP',
  inLanguage: 'ja',
  offers: {
    '@type': 'Offer',
    price: '98000',
    priceCurrency: 'JPY',
    url: 'https://propel-lab.co.jp/llmo-audit/',
    availability: 'https://schema.org/InStock',
    businessFunction: 'http://purl.org/goodrelations/v1#ProvideService',
  },
};

/** English Service entity for /en/. Same @id as the JA set (one entity, language-tagged). */
export const llmoAuditServiceSchemaEn = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://propel-lab.co.jp/#service-llmo-audit',
  name: 'LLMO Audit & Implementation Support',
  serviceType: 'LLM optimization / AI search visibility audit',
  provider: { '@id': 'https://propel-lab.co.jp/#org' },
  description:
    'An LLM optimization consulting line: from the free open-source llmo-checker to a fixed-scope LLMO audit report (¥98,000, measured AI-citation rates across Perplexity/Claude/Gemini/ChatGPT with a prioritized P0/P1/P2 roadmap delivered in two weeks) and monthly implementation support — fixed scope, no sales meetings.',
  url: 'https://propel-lab.co.jp/services/',
  areaServed: 'JP',
  inLanguage: 'en',
  offers: {
    '@type': 'Offer',
    price: '98000',
    priceCurrency: 'JPY',
    url: 'https://propel-lab.co.jp/llmo-audit/',
    availability: 'https://schema.org/InStock',
    businessFunction: 'http://purl.org/goodrelations/v1#ProvideService',
  },
};

export const musicGroupSchema = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  name: 'Yureru',
  alternateName: 'ゆれる',
  description:
    '「心が揺れる」感情の瞬間を音楽・言葉・映像でやさしくすくい上げるプロジェクト。バーチャルシンガーYumei、Silk Reignが所属。',
  genre: ['J-Pop', 'バラード', 'エモ', 'アンビエント'],
  foundingDate: '2024',
  member: [
    {
      '@type': 'Person',
      name: 'Yumei',
      alternateName: 'ユメイ',
      description: 'メインボーカル。繊細な感情を歌に込めるバーチャルシンガー。',
    },
    {
      '@type': 'Person',
      name: 'Silk Reign',
      alternateName: 'シルクレイン',
      description: '洋楽バラードを中心に深い感情を表現するアーティスト。',
    },
  ],
  sameAs: [
    'https://youtube.com/@Yureru-s4n',
    'https://note.com/yureru_propel',
    'https://www.instagram.com/yureru_s4n/',
  ],
  parentOrganization: { '@id': 'https://propel-lab.co.jp/#org' },
};

export const bookSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': 'https://propel-lab.co.jp/#book-claude-code-mastery',
    name: '実践Claude Code — コンテキストエンジニアリングで開発が変わる',
    alternateName: 'Practical Claude Code',
    author: { '@type': 'Person', name: 'ken imoto' },
    publisher: { '@type': 'Organization', name: 'Propel-Lab' },
    bookFormat: 'EBook',
    description:
      'Claude Codeの設計思想から、CLAUDE.mdの実践パターン、チーム開発、セキュリティまで。コンテキストエンジニアリングの導入でTypeScript開発の生産性300%向上を実現した全記録。',
    about: [
      'Claude Code',
      'コンテキストエンジニアリング',
      'Context Engineering',
      'CLAUDE.md',
      'AI開発',
      'Vibe Coding',
    ],
    inLanguage: ['ja', 'en'],
    url: 'https://zenn.dev/kenimo49/books/claude-code-mastery',
    isPartOf: {
      '@type': 'BookSeries',
      name: 'エンジニアのためのAI実践シリーズ',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': 'https://propel-lab.co.jp/#book-llmo',
    name: 'LLMO実践ガイド ― なぜChatGPTはあなたのサイトを無視するのか',
    alternateName: 'Why ChatGPT Ignores Your Website: The LLMO Practical Guide',
    author: { '@type': 'Person', name: 'ken imoto' },
    publisher: { '@type': 'Organization', name: 'Propel-Lab' },
    bookFormat: 'EBook',
    description:
      'Google検索で1位を取っても、ChatGPTの回答にあなたのサイトは出てきません。AI検索時代の新しい最適化手法LLMOを実装レベルで解説する実践ガイド。',
    about: [
      'LLMO',
      'LLM Optimization',
      'SEO',
      '構造化データ',
      'JSON-LD',
      'llms.txt',
      'AI検索',
    ],
    inLanguage: ['ja', 'en'],
    isPartOf: {
      '@type': 'BookSeries',
      name: 'エンジニアのためのAI実践シリーズ',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': 'https://propel-lab.co.jp/#book-engineer-psychology-tricks',
    name: 'エンジニアの心理トリック大全 — コードは正しいのに、なぜ提案が通らないのか',
    alternateName: 'Engineer Psychology Tricks: Why Your Proposal Doesn\'t Pass',
    author: { '@type': 'Person', name: 'ken imoto' },
    publisher: { '@type': 'Organization', name: 'Propel-Lab' },
    bookFormat: 'EBook',
    description:
      '20の認知バイアスと心理テクニックをエンジニア実務に翻訳した一冊。システム1/2、AI時代の新バイアス、見積もり/技術選定/デバッグ/コードレビュー/1on1/会議/交渉/心理的安全性/採用面接まで15章でカバー。',
    about: [
      '認知バイアス',
      'エンジニア心理学',
      'システム1/2',
      'コードレビュー',
      '見積もり',
      '1on1',
      '心理的安全性',
      '採用面接',
    ],
    inLanguage: ['ja', 'pt'],
    url: 'https://kenimoto.dev/pt/books/engineer-psychology-tricks',
    sameAs: [
      'https://zenn.dev/kenimo49/books/engineer-psychology-tricks',
      'https://www.amazon.com.br/dp/B0GZFBC7SP',
    ],
    isPartOf: {
      '@type': 'BookSeries',
      name: 'エンジニアのためのAI実践シリーズ',
    },
  },
];
