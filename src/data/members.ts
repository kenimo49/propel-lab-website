/**
 * /members/ に載せるメンバー。名刺の QR は /members/ken-imoto/ を指すので slug は変えない。
 * 本と道具の組 (pairs) は「本で書いた方法 → 試せる道具」の対応。本の並びは実売の多い順。
 */

export interface MemberLink {
  label: string;
  url: string;
}

export interface BookProductPair {
  /** title の | は改行してよい位置 (表示では消える) */
  book: { title: string; publisher?: string; url: string; image: string };
  product: { name: string; summary: string; url: string; image: string };
}

export interface LoopNode {
  no: string;
  verb: string;
  title: string;
  summary: string;
  items: MemberLink[];
}

export interface Member {
  slug: string;
  name: string;
  nameEn: string;
  /** 一覧カード用の短い肩書き */
  title: string;
  role: string;
  avatar: string;
  lead: string;
  summary: string;
  jobs: string[];
  loop: LoopNode[];
  pairs: BookProductPair[];
  career: string;
  email: string;
  links: MemberLink[];
}

const img = (file: string) => `images/members/ken-imoto/${file}`;

export const members: Member[] = [
  {
    slug: 'ken-imoto',
    name: '井本 賢',
    nameEn: 'KEN IMOTO',
    title: '代表社員',
    role: '合同会社Propel-Lab 代表社員',
    avatar: 'images/avatar.jpg',
    lead: '手放していい仕事を、AI へ。',
    summary:
      '業務のうち AI に任せられる部分を切り出して仕組みにする手伝いと、そのための道具づくり、やり方を本と講座にまとめる仕事をしています。',
    jobs: ['AIによる業務自動化サポート', '自社プロダクト開発', '技術書・講座'],
    loop: [
      {
        no: '03',
        verb: '書く',
        title: '技術書・講座',
        summary: '方法を、手順と実測つきでまとめます。',
        items: [
          { label: 'ナレッジグラフ活用大全', url: 'https://kenimoto.dev/ja/books/knowledge-graph-practical-guide/' },
          { label: 'MCP実践セキュリティ（インプレス）', url: 'https://kenimoto.dev/ja/books/mcp-security-practice/' },
          { label: '録画講座 Advanced RAG実践（Coloso）', url: 'https://coloso.jp/products/softwareengineer-imoto-jp' },
        ],
      },
      {
        no: '02',
        verb: '作る',
        title: '自社プロダクト',
        summary: '本の方法を、そのまま使える道具にします。',
        items: [
          { label: 'Fernlight-RAG-Bench-ja', url: 'https://kenimoto.dev/ja/products/fernlight-rag-bench-ja/' },
          { label: 'mcp-scorecard', url: 'https://kenimoto.dev/ja/products/mcp-scorecard/' },
          { label: 'loop-dev-ops', url: 'https://kenimoto.dev/ja/products/loop-dev-ops/' },
        ],
      },
      {
        no: '01',
        verb: '入れる',
        title: '業務自動化サポート',
        summary: '道具とやり方を、相談先の業務に合わせて入れます。',
        items: [
          { label: '業務の切り分け', url: '#contact' },
          { label: '仕組みづくりと引き渡し', url: '#contact' },
          { label: '社内向けの勉強会', url: '#contact' },
        ],
      },
    ],
    pairs: [
      {
        book: {
          title: 'ナレッジグラフ|活用大全',
          url: 'https://kenimoto.dev/ja/books/knowledge-graph-practical-guide/',
          image: img('book-knowledge-graph.jpg'),
        },
        product: {
          name: 'Fernlight-RAG-Bench-ja',
          summary: '日本語の RAG 評価データセット。講座の題材にも',
          url: 'https://kenimoto.dev/ja/products/fernlight-rag-bench-ja/',
          image: img('product-fernlight-rag-bench-ja.jpg'),
        },
      },
      {
        book: {
          title: 'ハーネス・|エンジニアリング',
          url: 'https://kenimoto.dev/ja/books/harness-engineering-guide/',
          image: img('book-harness-engineering.jpg'),
        },
        product: {
          name: 'loop-dev-ops',
          summary: 'issue から実装・検証・PR まで回す自動実装ループ',
          url: 'https://kenimoto.dev/ja/products/loop-dev-ops/',
          image: img('product-loop-dev-ops.jpg'),
        },
      },
      {
        book: {
          title: 'MCP実践|セキュリティ',
          publisher: 'インプレス',
          url: 'https://kenimoto.dev/ja/books/mcp-security-practice/',
          image: img('book-mcp-security.jpg'),
        },
        product: {
          name: 'mcp-scorecard',
          summary: 'MCP サーバーを入れる前の事前チェック CLI',
          url: 'https://kenimoto.dev/ja/products/mcp-scorecard/',
          image: img('product-mcp-scorecard.jpg'),
        },
      },
      {
        book: {
          title: 'AIくさい文章から|脱出する技術',
          url: 'https://kenimoto.dev/ja/books/ai-text-slop-escape/',
          image: img('book-ai-text-slop.jpg'),
        },
        product: {
          name: 'rhythm-lens',
          summary: '文章のリズムを測る',
          url: 'https://kenimoto.dev/ja/products/rhythm-lens/',
          image: img('product-rhythm-lens.jpg'),
        },
      },
    ],
    career:
      '九州工業大学 情報工学部を卒業。ロボットのアプリ開発（自律移動・顔認識）、SIer を経て、遠隔接客サービスのスタートアップや業務委託の仕事で、ビデオ通話・音声認識・RAG による自動応答などを作ってきました。2025年に合同会社Propel-Labを設立。',
    email: 'imoto@propel-lab.co.jp',
    links: [
      { label: 'kenimoto.dev', url: 'https://kenimoto.dev/ja/' },
      { label: 'X @kenimo49', url: 'https://x.com/kenimo49' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kenimo49' },
    ],
  },
];

export const getMember = (slug: string) => members.find((m) => m.slug === slug);
