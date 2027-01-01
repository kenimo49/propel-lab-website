export type ServiceKind = 'offering' | 'project';

export interface Service {
  id: string;
  name: string;
  category: string;
  summary: string;
  target: string;
  tech: string[];
  kind: ServiceKind;
  platforms?: string[];
  youtube?: string;
  characters?: string[];
  external_url?: string;
  price?: string;
  priceNote?: string;
  /** false にするとサイト上の表示から除外される (データは保持、復活は true に戻すだけ) */
  published?: boolean;
}

export const services: Service[] = [
  {
    id: 'llmo-audit',
    name: 'LLMO診断・実装伴走',
    category: 'LLM最適化コンサルティング',
    summary: 'AI検索（Perplexity / Claude / Gemini / ChatGPT）での被引用を実測し、P0/P1/P2の優先度付き改善ロードマップを納品 — 無料OSSのllmo-checkerから診断レポート、実装伴走まで範囲固定・商談なしの3段階',
    target: 'AI検索経由の流入を増やしたい事業者・メディア運営者',
    tech: ['LLMO', 'JSON-LD', 'llms.txt', 'AI引用実測', 'harness-ops'],
    kind: 'offering',
  },
  {
    id: 'learningmate',
    name: 'LearningMate',
    category: '教育コンテンツ',
    summary: 'LLM活用の教育コンテンツ企画・制作・販売',
    target: 'エンジニア、AI活用を学びたい人',
    tech: ['Claude Code', 'Context Engineering'],
    platforms: ['Udemy', 'Zenn'],
    external_url: '/learningmate/',
    kind: 'offering',
  },
  {
    id: 'ai-loop',
    name: 'AI-Loop',
    category: 'マーケティング自動化',
    summary: 'SNS運用自動化・コンテンツマーケティング支援',
    target: '企業のSNS担当者',
    tech: ['LLMエージェント', 'インプレッション分析'],
    kind: 'offering',
    published: false,
  },
  {
    id: 'autocrew',
    name: 'AutoCrew',
    category: '業務自動化コンサルティング',
    summary: 'LLMによる自動実行エージェント構成・業務最適化',
    target: '業務効率化を求める企業',
    tech: ['マルチエージェント', 'MCP', 'CLI Skill'],
    kind: 'offering',
    published: false,
  },
  {
    id: 'llmo-website-builder-pdf',
    name: 'LLMOウェブサイト構築ガイド（PDF教材）',
    category: 'PDF教材',
    summary: 'AI検索に引用されるサイトの構築手順を54ページにまとめたPDF教材。Astro + JSON-LD + llms.txt + URL.md パターンを実装ベースで解説。診断・伴走の前段として「まずは自分で作ってみたい」方向け。',
    target: 'AI検索対応サイトを自分で構築したいエンジニア・サイト運営者',
    tech: ['LLMO', 'Astro', 'JSON-LD', 'llms.txt'],
    platforms: ['PDF (Stripe Payment Link直販)'],
    external_url: '/products/llmo-website-builder/',
    price: '¥1,000',
    priceNote: '54ページ・PDF即時ダウンロード',
    kind: 'offering',
  },
  {
    id: 'kaoriq',
    name: 'KaoriQ',
    category: '香水選びのメディア',
    summary: '5問の診断で自分の香りのタイプ（6つの系統）が分かり、香水の選び方・贈り方の記事を読める香水選びのメディア（無料、日本語・英語）。記事の企画、執筆、公開と、アクセスを見た次の企画は AI が回している',
    target: '自分に合う香水や、人に贈る香りを選びたい人',
    tech: ['LLMエージェント', 'LLMO', 'harness-ops'],
    platforms: ['kaoriq.com'],
    external_url: 'https://kaoriq.com/',
    kind: 'project',
  },
  {
    id: 'mypcrig',
    name: 'mypcrig',
    category: 'PC・GPU 選びのメディア',
    summary: 'AI 開発、ゲーム、ノート PC、Mac など用途ごとに、PC と GPU の選び方を載せるメディア（無料）。記事の企画、執筆、公開と、検索とアクセスを見た次の企画は AI が回している',
    target: 'ローカル LLM を動かす PC や、ゲーム用の PC・ノート PC を、予算の中で選びたい人',
    tech: ['LLMエージェント', 'GA4 + Search Console', 'harness-ops', 'iris-lab実機ベンチマーク'],
    platforms: ['mypcrig.com'],
    external_url: 'https://mypcrig.com/',
    kind: 'project',
  },
  {
    id: 'legacydram',
    name: 'legacydram',
    category: 'ウイスキーを人物から読むメディア',
    summary: 'ウイスキーの銘柄を、蒸留所をつくった人・ブレンダーの決断から読み解くメディア（無料、日本語・英語）。記事の企画、執筆、公開は AI が回している',
    target: '銘柄の名前だけでなく、その味ができた理由まで知りたいウイスキー好き',
    tech: ['LLMエージェント', 'harness-ops', 'context-forge人物・銘柄DB', 'EN/JAバイリンガル'],
    platforms: ['legacydram.com'],
    external_url: 'https://legacydram.com/',
    kind: 'project',
  },
  {
    id: 'yureru',
    name: 'Yureru',
    category: '音楽・クリエイティブ',
    summary: '感動の構造化と音楽化プロジェクト',
    target: '音楽・クリエイティブ愛好者',
    tech: ['Suno AI', 'Stable Diffusion', 'Canva', 'CapCut'],
    characters: ['Yumei（メイン）', 'Silk Reign（洋楽バラード）'],
    youtube: 'https://youtube.com/@Yureru-s4n',
    kind: 'project',
  },
  {
    id: 'kusamitori',
    name: 'kusamitori',
    category: '文章チェック Web アプリ',
    summary: '貼った日本語の文章から「AIっぽく読まれる所」を見つけ、1件ずつ理由・根拠（強さのラベルつき）・直し方を示す無料の Web アプリ。AI が書いたかの判定はせず、直すかは本人が選ぶ。貼った文章はブラウザの外に出さない',
    target: 'メール・報告書・提案書を書く会社員、文章が AI っぽいと言われた人',
    tech: ['Astro + Tailwind', 'Cloudflare Pages', 'ブラウザ内の正規表現・辞書チェック', 'loop-dev-ops'],
    platforms: ['kusamitori.com'],
    external_url: 'https://kusamitori.com/',
    kind: 'project',
  },
  {
    id: 'kujitenbin',
    name: 'くじ天秤',
    category: '宝くじの期待値比較 Web アプリ',
    summary: '「当てない、比べる」宝くじの期待値比較 Web アプリ（無料）。当選確率は上がらないと明記したうえで、ジャンボ系5種とミニの5年分の期待値と確率を比べ、買う回を決める材料を出す',
    target: '宝くじを買う前に、どの回・どの種類を買うかを比べたい人',
    tech: ['Astro + Tailwind', 'Cloudflare Workers', '総務省公開データ（等級表）', 'loop-dev-ops'],
    platforms: ['kujitenbin.com'],
    external_url: 'https://kujitenbin.com/',
    kind: 'project',
  },
  {
    id: 'kotoishi',
    name: 'コトイシ',
    category: 'エンジニアの法則・名言辞典',
    summary: 'エンジニアが仕事で出会う法則・原則・名言を、1つずつ出典までさかのぼって確かめ、確かめたものだけを載せる無料の辞典サイト。確かめた日と原典の場所を書き、本人が言っていない言葉は誰の言葉かまで書く',
    target: '設計レビューや会議で法則・名言を持ち出され、元の意味と出典を確かめたいエンジニア',
    tech: ['Astro', 'Cloudflare Workers Static Assets', '4言語（日本語・英語・ポルトガル語・スペイン語）'],
    platforms: ['kotoishi.com'],
    external_url: 'https://kotoishi.com/',
    kind: 'project',
  },
];
