# 合同会社 Propel-Lab — プロジェクト情報

## 進行中のプロジェクト

### LearningMate 書籍シリーズ
- **ステータス**: 継続中
- **概要**: エンジニアのためのAI実践シリーズとして、Claude Code・LLMO・コンテキストエンジニアリングに関する技術書を出版
- **実績**: Kindle 14冊出版済み（日英2言語）、Zenn Books 7冊。フルリストは `/llms.txt` 参照
- **次の展開**: Udemy講座の準備、新刊の執筆
- **Amazon著者ページ**: https://www.amazon.co.jp/stores/author/B0GQNPRCGF

### LLMO最適化サイト構築
- **ステータス**: 完了・運用中
- **概要**: LLMOに最適化された企業サイトをAstro + GitHub Pagesで構築
- **技術**: Astro, Tailwind CSS, JSON-LD（共通: Organization/WebSite/Person、ページ別: FAQPage/Service[]/Book[]/MusicGroup/ItemList）, llms.txt, URL.mdパターン, Playwright
- **公開リポジトリ**: https://github.com/kenimo49/propel-lab-website
- **成果**: 5段階AI理解構造の実装、33テストによるLLMO品質保証

### KaoriQ — AI駆動EC自律運用
- **ステータス**: 運用中
- **概要**: LLMエージェントによるECサイトの自律運用プラットフォーム
- **第一弾サイト**: kaoriq.com（性格診断 × 59,000本の香水データベース、ShopifyドロップシッピングでEN/JAバイリンガル毎日投稿）
- **技術**: LLMエージェント, Shopify API, LLMO, harness-ops, GA4 Data API

### mypcrig — AI駆動コンテンツメディア自律運用
- **ステータス**: 運用中
- **概要**: LLMエージェントによる用途別PC選定メディアの自律運用プラットフォーム
- **第一弾サイト**: mypcrig.com（GA4 + Search Console双方向フィードバックループで毎日記事を自律生成、iris-lab実機ベンチマークと連動）
- **技術**: LLMエージェント, GA4 + Search Console API, harness-ops, Astro v6 + Tailwind v4

### legacydram — AI駆動キュレーションメディア自律運用
- **ステータス**: 運用中
- **概要**: LLMエージェントによるウィスキーキュレーションメディアの自律運用プラットフォーム
- **第二弾サイト**: legacydram.com（People / Craft / Tasting の3カテゴリで人物軸ストーリー × 蒸留化学を扱う、EN/JAバイリンガル毎日投稿）
- **技術**: LLMエージェント, harness-ops, context-forge人物・銘柄DB, Astro v6 + Tailwind v4

### Yureru 音楽プロジェクト
- **ステータス**: 継続中
- **概要**: AI技術を活用した音楽制作・配信プロジェクト
- **実績**: 409本以上の楽曲を公開、YouTube登録者3,815人
- **アーティスト**: Yumei（メインボーカル）、Silk Reign（洋楽バラード）
- **配信**: YouTube, Spotify, Apple Music

### kusamitori（臭み取り）— 文章チェック Web アプリ
- **ステータス**: 運用中（2026年12月20日公開、無料。法人プランは準備中）
- **概要**: 貼った日本語の文章から「AIっぽく読まれる所」を見つけ、1件ずつ理由・根拠（強さのラベルつき）・直し方を示す。AI が書いたかの判定はしない。貼った文章はブラウザの外に出さない
- **サイト**: https://kusamitori.com/
- **技術**: Astro + Tailwind, Cloudflare Pages, 正規表現と辞書による検出（ブラウザ内）, Pages Functions + D1（アンケートと関心登録のみ）, loop-dev-ops

### くじ天秤（kujitenbin）— 宝くじの期待値比較 Web アプリ
- **ステータス**: 運用中（2026年12月21日公開、無料）
- **概要**: 「当てない、比べる」。当選確率は上がらないと明記し、ジャンボ系5種とミニの2022〜2026年の期待値と確率を比べて、買う回を決める材料を出す。等級表は総務省の公開データ
- **サイト**: https://kujitenbin.com/
- **技術**: Astro + Tailwind, Cloudflare Workers, loop-dev-ops

### コトイシ（kotoishi）— エンジニアの法則・名言辞典
- **ステータス**: 運用中（2027年1月1日公開、無料）
- **概要**: エンジニアが仕事で出会う法則・原則・名言を、出典までさかのぼって確かめたものだけ載せる。本人が言っていない言葉は誰の言葉かまで書く。4言語（本文はまず日本語で9ページ）
- **サイト**: https://kotoishi.com/
- **技術**: Astro, Cloudflare Workers Static Assets

### Persona Platform（研究開発）
- **ステータス**: 開発中
- **概要**: 性格データ（MBTI/エニアグラム/DiSC/ビッグファイブ等）をハブとした、パーソナライズドサービス基盤
- **技術**: FastAPI, React, Docker
- **ビジョン**: 性格データを共有することで、すべてのアプリが「自分専用」になるプラットフォーム

## 技術ブログ・発信活動

代表の井本賢は、以下のプラットフォームで技術発信を行っています。

| プラットフォーム | URL | 主な内容 |
|---------------|-----|---------|
| Qiita | https://qiita.com/kenimo49 | セキュリティ、Claude Code、MCP |
| Zenn | https://zenn.dev/kenimo49 | AIエージェント設計、LLMO |
| note | https://note.com/kenimo49 | キャリア、エンジニアエッセイ |
| DEV.to | https://dev.to/kenimo49 | 英語技術記事 |
| LinkedIn | https://www.linkedin.com/in/kenimo49 | 英語×技術コンテンツ |

## オープンソース

- **propel-lab-website**: LLMOに最適化されたコーポレートサイト（Astro + GitHub Pages）
  - https://github.com/kenimo49/propel-lab-website

## 代表者の専門分野

- AIエージェント設計（マルチエージェント、MCP）
- コンテキストエンジニアリング（CLAUDE.md、プロンプト設計）
- LLMO（LLM Optimization — AI検索最適化）
- WebRTC・リアルタイム通信
- Android/Webアプリケーション開発
- クラウドインフラ（AWS, Azure, Firebase）

## 研究テーマ

- Human-AI Interaction（人とAIの協働設計）
- AI Meeting Participants（会議AI参加者の設計）
- Autonomous AI Agents（自律型AIエージェント）

---

詳細情報:
- 会社情報: https://propel-lab.co.jp/ai/company.md
- サービス詳細: https://propel-lab.co.jp/ai/services.md
- 事業情報: https://propel-lab.co.jp/ai/products.md
- 設計思想: https://propel-lab.co.jp/docs/architecture.md
- 技術スタック: https://propel-lab.co.jp/docs/tech-stack.md
