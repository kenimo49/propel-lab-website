# 合同会社 Propel-Lab — 自社プロダクト

自社で作って運用しているものです。技術サポートで扱う仕組み（AI による運用、宣伝戦略、LLMO）は、まずここで試します。各プロダクトのページに、月ごとのアクセス数・検索での表示回数・AI 検索から来た数・売上と利益を、取得した日つきで載せています。0円の月も 0円のまま書きます。

一覧: https://propel-lab.co.jp/#products

## Web アプリ

### コトイシ（kotoishi）— エンジニアの法則・名言辞典
- **状態**: 運営中（2027年1月1日公開、無料）
- **概要**: エンジニアが仕事で出会う法則・原則・名言を、1つずつ出典までさかのぼって確かめ、確かめたものだけを載せる。確かめた日と原典の場所を書き、本人が言っていない言葉は誰の言葉かまで書く
- **掲載**: 日本語で9ページから。出典を確かめたものから順に足す
- **言語**: 日本語・英語・ポルトガル語・スペイン語
- **技術**: Astro, Cloudflare Workers Static Assets
- **ページ**: https://propel-lab.co.jp/products/kotoishi/
- **サイト**: https://kotoishi.com/

### kusamitori（臭み取り）— 文章チェック Web アプリ
- **状態**: 運営中（2026年12月20日公開、無料。法人プランは準備中）
- **概要**: 貼った日本語の文章から「AIっぽく読まれる所」を見つけ、1件ずつ理由・根拠（強さのラベルつき）・直し方を示す。AI が書いたかの判定はしない。貼った文章はブラウザの外に出さない
- **技術**: Astro + Tailwind, Cloudflare Pages, 正規表現と辞書による検出（ブラウザ内）, loop-dev-ops（issue 駆動の AI 実装ループ）
- **ページ**: https://propel-lab.co.jp/products/kusamitori/
- **サイト**: https://kusamitori.com/

### くじ天秤（kujitenbin）— 宝くじの期待値比較 Web アプリ
- **状態**: 売却検討中（2026年12月21日公開、無料）。譲渡に含めるもの: ドメイン、ソースコード、データ。相談は info@propel-lab.co.jp
- **概要**: 「当てない、比べる」。当選確率は上がらないと明記し、ジャンボ系5種とミニの2022〜2026年の期待値と確率を比べて、買う回を決める材料を出す。等級表は総務省の公開データ
- **技術**: Astro + Tailwind, Cloudflare Workers, loop-dev-ops
- **ページ**: https://propel-lab.co.jp/products/kujitenbin/
- **サイト**: https://kujitenbin.com/

## AI で運用しているメディア

記事の企画、執筆、公開は AI（Claude Code と社内の運用の仕組み harness-ops）が回し、人が決めるのは編集の方針と公開後の確かめです。

### mypcrig — PC・GPU 選びのメディア
- **状態**: 運営中（2026年5月公開）
- **概要**: AI 開発、ゲーム、ノート PC、Mac、パーツなど用途ごとに、PC と GPU の選び方を載せる。用途と予算から構成の候補を出す診断、ブラウザで動くローカル LLM の速度の計測ツールもある
- **記事**: 日本語337本（2027年1月1日時点）。検索で表示はあるのに順位が低い語を拾って、次に書く記事を決める。提供記事は載せない
- **ページ**: https://propel-lab.co.jp/products/mypcrig/
- **サイト**: https://mypcrig.com/

### KaoriQ — 香水選びのメディア
- **状態**: 運営中（2026年5月公開）
- **概要**: 5問の診断で自分の香りのタイプ（6つの系統）が分かり、香水の選び方・贈り方の記事を読める
- **記事**: 日本語287本、英語75本（2027年1月1日時点）
- **ページ**: https://propel-lab.co.jp/products/kaoriq/
- **サイト**: https://kaoriq.com/

### legacydram — ウイスキーを人物から読むメディア
- **状態**: 運営中（2026年5月公開）
- **概要**: ウイスキーの銘柄を、蒸留所をつくった人・ブレンダー・所有者の決断から読み解く。人物・つくり方・飲み比べの3つに分けて載せる。「ベスト◯選」の並べ記事と提供記事は載せない
- **記事**: 日本語91本、英語93本（2027年1月1日時点）
- **ページ**: https://propel-lab.co.jp/products/legacydram/
- **サイト**: https://legacydram.com/

## このサイト

- **propel-lab.co.jp**: LLMO の形で作った会社のサイト。Astro + GitHub Pages、JSON-LD、llms.txt、URL.md（同じ URL に .md を付けると Markdown が返る）
- **ソース**: https://github.com/kenimo49/propel-lab-website

---

詳細情報:
- 会社情報: https://propel-lab.co.jp/ai/company.md
- 事業情報: https://propel-lab.co.jp/ai/products.md
- 技術サポート: https://propel-lab.co.jp/ai/services.md
- 設計思想: https://propel-lab.co.jp/docs/architecture.md
- 技術スタック: https://propel-lab.co.jp/docs/tech-stack.md
