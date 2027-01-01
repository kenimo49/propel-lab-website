/**
 * 自社プロダクトの LP (/products/<id>/) に出す数字。
 *
 * - 数字はページに直書きせず、ここにプロダクト id ごと・月ごとにまとめる。
 * - 値はすべて「いつ・どこから取ったか」(period / source / fetchedAt) を持つ。
 * - 取れていない数字は status: 'unmeasured' にして理由を書く。0 と未計測を混ぜない。
 * - 推測の数字は入れない。自動更新するときも、この形のまま値を差し替える。
 */

export type MetricSource = 'GA4' | 'Search Console' | 'marketing-ops';

/** 読む人に見せる出どころの呼び名。社内の道具の名前 (marketing-ops) はページに出さない */
export const SOURCE_LABELS: Record<MetricSource, string> = {
  GA4: 'GA4',
  'Search Console': 'Search Console',
  'marketing-ops': '社内の収支の記録',
};

export interface MeasuredMetric {
  status: 'measured';
  value: number;
  unit: '件' | '回' | '円';
  /** 数字の対象期間 (両端を含む、JST) */
  period: { start: string; end: string };
  source: MetricSource;
  /** 取り方の詳細 (指標名・条件) */
  sourceDetail: string;
  /** 取得した日 */
  fetchedAt: string;
  /** 読む人に見せる補足 */
  note?: string;
}

export interface UnmeasuredMetric {
  status: 'unmeasured';
  reason: string;
}

export type Metric = MeasuredMetric | UnmeasuredMetric;

export interface MonthMetrics {
  /** YYYY-MM */
  month: string;
  /** GA4 のセッション数 */
  sessions: Metric;
  /** AI 検索 (chatgpt.com・perplexity.ai など) を参照元とするセッション数 */
  aiReferrals: Metric;
  /** Google 検索での表示回数 */
  searchImpressions: Metric;
  /** Google 検索からのクリック数 */
  searchClicks: Metric;
  revenue: Metric;
  /** 売上から記録にある費用を引いたもの */
  profit: Metric;
}

export interface LlmoMetricSlot {
  label: string;
  /** 'preparing' の間は、LP には項目名 (label) だけを出す */
  status: 'preparing';
  description: string;
}

export interface ProductMetrics {
  /** 状態の札 (例: 売却検討中) */
  /** 売却検討中のときに付ける。includes は譲渡に含めるもの (タグで見せる) */
  status?: { label: string; kind: 'for-sale'; includes?: string[] };
  /** 公開日 (YYYY-MM-DD) */
  launchedAt: string;
  /** 新しい月が先頭 */
  months: MonthMetrics[];
  llmo: LlmoMetricSlot[];
}

/** LP (/products/<id>/) を作るプロダクト (トップの 02 の並び順) */
export const PRODUCT_LP_IDS = ['kotoishi', 'kusamitori', 'kujitenbin', 'mypcrig', 'kaoriq', 'legacydram'];

/** AI 検索として数える参照元 (GA4 の sessionSource に含まれる語) */
export const AI_REFERRAL_SOURCES = [
  'chatgpt.com',
  'chat.openai.com',
  'perplexity.ai',
  'claude.ai',
  'gemini.google.com',
  'copilot.microsoft.com',
];

export const productMetrics: Record<string, ProductMetrics> = {
  kujitenbin: {
    status: { label: '売却検討中', kind: 'for-sale', includes: ['ドメイン', 'ソースコード', 'データ'] },
    launchedAt: '2026-12-21',
    months: [
      {
        month: '2026-12',
        sessions: {
          status: 'measured',
          value: 102,
          unit: '件',
          period: { start: '2026-12-21', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessions (月ごと)',
          fetchedAt: '2027-01-01',
          note: '参照元はほぼすべて直接 (direct)。国別では米国が68件。ボット（自動のアクセス）が混ざっている可能性があります',
        },
        aiReferrals: {
          status: 'measured',
          value: 0,
          unit: '件',
          period: { start: '2026-12-21', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessionSource 別 sessions。AI_REFERRAL_SOURCES に当たる参照元はなかった',
          fetchedAt: '2027-01-01',
        },
        searchImpressions: {
          status: 'measured',
          value: 45,
          unit: '回',
          period: { start: '2026-12-21', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (sc-domain:kujitenbin.com) の impressions。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        searchClicks: {
          status: 'measured',
          value: 0,
          unit: '回',
          period: { start: '2026-12-21', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (sc-domain:kujitenbin.com) の clicks。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        revenue: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-21', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: 'marketing-ops の商品別の収支 (get_money) にくじ天秤の売上の記録なし。広告・アフィリエイト・課金は置いていない',
          fetchedAt: '2027-01-01',
          note: '無料の Web アプリで、広告も課金もありません',
        },
        profit: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-21', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: '売上 0円 − 記録にある費用 0円。marketing-ops に費用の記録はない',
          fetchedAt: '2027-01-01',
          note: '費用の記録がないため、ドメイン代などは引いていません',
        },
      },
    ],
    llmo: [
      {
        label: 'AI 検索での引用',
        status: 'preparing',
        description: 'ChatGPT や Perplexity などに宝くじの期待値を聞いたとき、くじ天秤が出典として挙がるか。',
      },
      {
        label: 'AI 検索から来た人の動き',
        status: 'preparing',
        description: 'AI 検索から来た人が、どのくじのページを見て、どこまで読んだか。',
      },
    ],
  },
  kotoishi: {
    launchedAt: '2027-01-01',
    months: [
      {
        month: '2027-01',
        sessions: {
          status: 'measured',
          value: 18,
          unit: '件',
          period: { start: '2027-01-01', end: '2027-01-01' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessions',
          fetchedAt: '2027-01-01',
          note: '公開した日の数字です。参照元はすべて直接 (direct) で、国別では米国が11件。ボット（自動のアクセス）が混ざっている可能性があります',
        },
        aiReferrals: {
          status: 'measured',
          value: 0,
          unit: '件',
          period: { start: '2027-01-01', end: '2027-01-01' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessionSource 別 sessions のうち AI_REFERRAL_SOURCES に当たるもの。当たる参照元はなかった',
          fetchedAt: '2027-01-01',
        },
        searchImpressions: { status: 'unmeasured', reason: '2027年1月1日に公開したばかりで、Search Console にまだ数字が出ていません（出るまで2日ほどかかります）。' },
        searchClicks: { status: 'unmeasured', reason: '2027年1月1日に公開したばかりで、Search Console にまだ数字が出ていません。' },
        revenue: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2027-01-01', end: '2027-01-01' },
          source: 'marketing-ops',
          sourceDetail: 'marketing-ops の商品別の収支 (get_money) に売上の記録なし。サイトに Amazon アソシエイトのタグ・掲載料の枠はまだない',
          fetchedAt: '2027-01-01',
          note: '無料の辞典サイトで、本の紹介の枠（Amazon アソシエイト・掲載料）はまだ置いていません',
        },
        profit: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2027-01-01', end: '2027-01-01' },
          source: 'marketing-ops',
          sourceDetail: '売上 0円 − 記録にある費用 0円。marketing-ops に費用の記録はない',
          fetchedAt: '2027-01-01',
          note: '費用の記録がないため、ドメイン代などは引いていません',
        },
      },
    ],
    llmo: [
      {
        label: 'AI 検索での引用',
        status: 'preparing',
        description: 'ChatGPT や Perplexity などにエンジニアの法則や名言の出典を聞いたとき、コトイシが出典として挙がるか。',
      },
      {
        label: 'AI 検索から来た人の動き',
        status: 'preparing',
        description: 'AI 検索から来た人が、どのページを見て、どこまで読んだか。',
      },
    ],
  },
  kusamitori: {
    launchedAt: '2026-12-20',
    months: [
      {
        month: '2026-12',
        sessions: {
          status: 'measured',
          value: 124,
          unit: '件',
          period: { start: '2026-12-20', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessions',
          fetchedAt: '2027-01-01',
          note: '参照元は直接 (direct) が114件。国別では米国が75件。ボット（自動のアクセス）が混ざっている可能性があります',
        },
        aiReferrals: {
          status: 'measured',
          value: 0,
          unit: '件',
          period: { start: '2026-12-20', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessionSource 別 sessions のうち AI_REFERRAL_SOURCES に当たるもの。当たる参照元はなかった',
          fetchedAt: '2027-01-01',
        },
        searchImpressions: {
          status: 'measured',
          value: 1340,
          unit: '回',
          period: { start: '2026-12-20', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (sc-domain:kusamitori.com) の impressions。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        searchClicks: {
          status: 'measured',
          value: 4,
          unit: '回',
          period: { start: '2026-12-20', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (sc-domain:kusamitori.com) の clicks。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        revenue: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-20', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: 'marketing-ops の商品別の収支 (get_money) に売上の記録なし。広告・アフィリエイト・課金は置いていない',
          fetchedAt: '2027-01-01',
          note: '無料の Web アプリで、広告も課金もありません。法人プランは準備中です',
        },
        profit: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-20', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: '売上 0円 − 記録にある費用 0円。marketing-ops に費用の記録はない',
          fetchedAt: '2027-01-01',
          note: '費用の記録がないため、ドメイン代などは引いていません',
        },
      },
    ],
    llmo: [
      {
        label: 'AI 検索での引用',
        status: 'preparing',
        description: 'ChatGPT や Perplexity などにAI っぽく読まれる文章の直し方を聞いたとき、kusamitoriが出典として挙がるか。',
      },
      {
        label: 'AI 検索から来た人の動き',
        status: 'preparing',
        description: 'AI 検索から来た人が、どのページを見て、どこまで読んだか。',
      },
    ],
  },
  mypcrig: {
    launchedAt: '2026-05-04',
    months: [
      {
        month: '2026-12',
        sessions: {
          status: 'measured',
          value: 4316,
          unit: '件',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessions',
          fetchedAt: '2027-01-01',
          note: '国別ではシンガポールからの262件を含みます。シンガポールからのアクセスは、ほかの自社サイトではボット（自動のアクセス）が多くを占めています',
        },
        aiReferrals: {
          status: 'measured',
          value: 31,
          unit: '件',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessionSource 別 sessions のうち AI_REFERRAL_SOURCES に当たるもの。gemini.google.com 20・chatgpt.com 8・perplexity.ai 3',
          fetchedAt: '2027-01-01',
          note: 'Gemini から20件、ChatGPT から8件、Perplexity から3件',
        },
        searchImpressions: {
          status: 'measured',
          value: 48516,
          unit: '回',
          period: { start: '2026-12-01', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (https://mypcrig.com/) の impressions。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        searchClicks: {
          status: 'measured',
          value: 1247,
          unit: '回',
          period: { start: '2026-12-01', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (https://mypcrig.com/) の clicks。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        revenue: { status: 'unmeasured', reason: '売上は Amazon アソシエイトの紹介料です。12月分のレポートを確かめてから載せます。' },
        profit: { status: 'unmeasured', reason: '売上を確かめてから載せます。' },
      },
    ],
    llmo: [
      {
        label: 'AI 検索での引用',
        status: 'preparing',
        description: 'ChatGPT や Perplexity などに用途に合う PC や GPUを聞いたとき、mypcrigが出典として挙がるか。',
      },
      {
        label: 'AI 検索から来た人の動き',
        status: 'preparing',
        description: 'AI 検索から来た人が、どのページを見て、どこまで読んだか。',
      },
    ],
  },
  kaoriq: {
    launchedAt: '2026-05-02',
    months: [
      {
        month: '2026-12',
        sessions: {
          status: 'measured',
          value: 4019,
          unit: '件',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessions',
          fetchedAt: '2027-01-01',
          note: '国別ではシンガポールからの188件を含みます。シンガポールからのアクセスは、ほかの自社サイトではボット（自動のアクセス）が多くを占めています',
        },
        aiReferrals: {
          status: 'measured',
          value: 9,
          unit: '件',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessionSource 別 sessions のうち AI_REFERRAL_SOURCES に当たるもの。chatgpt.com 5・gemini.google.com 4',
          fetchedAt: '2027-01-01',
          note: 'ChatGPT から5件、Gemini から4件',
        },
        searchImpressions: {
          status: 'measured',
          value: 64534,
          unit: '回',
          period: { start: '2026-12-01', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (https://kaoriq.com/) の impressions。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        searchClicks: {
          status: 'measured',
          value: 1877,
          unit: '回',
          period: { start: '2026-12-01', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (https://kaoriq.com/) の clicks。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        revenue: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: 'marketing-ops の商品別の収支 (get_money) に売上の記録なし。販売 (Shopify) とアフィリエイトのタグはまだない',
          fetchedAt: '2027-01-01',
          note: '香水の販売やアフィリエイトは、まだ置いていません',
        },
        profit: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: '売上 0円 − 記録にある費用 0円。marketing-ops に費用の記録はない',
          fetchedAt: '2027-01-01',
          note: '費用の記録がないため、ドメイン代などは引いていません',
        },
      },
    ],
    llmo: [
      {
        label: 'AI 検索での引用',
        status: 'preparing',
        description: 'ChatGPT や Perplexity などに香水の選び方や贈り方を聞いたとき、KaoriQが出典として挙がるか。',
      },
      {
        label: 'AI 検索から来た人の動き',
        status: 'preparing',
        description: 'AI 検索から来た人が、どのページを見て、どこまで読んだか。',
      },
    ],
  },
  legacydram: {
    launchedAt: '2026-05-08',
    months: [
      {
        month: '2026-12',
        sessions: {
          status: 'measured',
          value: 870,
          unit: '件',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessions',
          fetchedAt: '2027-01-01',
          note: '参照元は直接 (direct) が539件。国別ではシンガポールが235件で最も多く、ボット（自動のアクセス）がかなり混ざっていると見ています',
        },
        aiReferrals: {
          status: 'measured',
          value: 3,
          unit: '件',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'GA4',
          sourceDetail: 'GA4 Data API の sessionSource 別 sessions のうち AI_REFERRAL_SOURCES に当たるもの。perplexity.ai 3',
          fetchedAt: '2027-01-01',
          note: 'Perplexity から3件',
        },
        searchImpressions: {
          status: 'measured',
          value: 13216,
          unit: '回',
          period: { start: '2026-12-01', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (https://legacydram.com/) の impressions。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        searchClicks: {
          status: 'measured',
          value: 162,
          unit: '回',
          period: { start: '2026-12-01', end: '2026-12-30' },
          source: 'Search Console',
          sourceDetail: 'Search Console API (https://legacydram.com/) の clicks。12/31 分は未反映 (約2日遅れ)',
          fetchedAt: '2027-01-01',
        },
        revenue: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: 'marketing-ops の商品別の収支 (get_money) に売上の記録なし。Amazon へのリンクにアソシエイトのタグはまだ付けていない',
          fetchedAt: '2027-01-01',
          note: 'Amazon へのリンクはありますが、アソシエイトのタグはまだ付けていません',
        },
        profit: {
          status: 'measured',
          value: 0,
          unit: '円',
          period: { start: '2026-12-01', end: '2026-12-31' },
          source: 'marketing-ops',
          sourceDetail: '売上 0円 − 記録にある費用 0円。marketing-ops に費用の記録はない',
          fetchedAt: '2027-01-01',
          note: '費用の記録がないため、ドメイン代などは引いていません',
        },
      },
    ],
    llmo: [
      {
        label: 'AI 検索での引用',
        status: 'preparing',
        description: 'ChatGPT や Perplexity などにウイスキーの銘柄やつくり手を聞いたとき、legacydramが出典として挙がるか。',
      },
      {
        label: 'AI 検索から来た人の動き',
        status: 'preparing',
        description: 'AI 検索から来た人が、どのページを見て、どこまで読んだか。',
      },
    ],
  },
};
