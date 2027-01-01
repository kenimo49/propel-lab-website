/** FAQPage JSON-LD content per language. */

interface QA {
  question: string;
  answer: string;
}

// トップの FAQ (見える FAQ と JSON-LD の両方がここを参照する)。
// 中身は src/content/faq/index.md (/faq.md) と public/llms-full.txt の FAQ にも写している。直すときは3か所をそろえる。
// 価格・納期・実績の数字は書かない (決まっていないため)。
const ja: QA[] = [
  {
    question: 'Propel-Lab はどんな会社ですか？',
    answer:
      '合同会社Propel-Labは福岡の会社です。事業は3つで、AI による業務の自動化やプロダクトの技術構成の相談などの技術サポート、自社の Web アプリと AI で運用しているメディアの開発と運用、技術書・講座の執筆をしています。技術サポートで提案するのは、自社のプロダクトで実際に回して効いた方法だけです。',
  },
  {
    question: '技術サポートでは何を頼めますか？',
    answer:
      '次の4つです。AI による業務の自動化（手作業で回している業務を、AI とスクリプトで自動で回るようにする）。コンテンツの宣伝戦略（記事、本、SNS のどこに何を出すかを、実測のデータをもとに決める）。LLMO（AI 検索に、会社や商品の情報が正しく出るようにする）。プロダクトの技術構成の相談（社内で使う業務システムか、一般の人向けのサービスかに合わせて助言する）。',
  },
  {
    question: '小さな会社や個人事業でも相談できますか？',
    answer:
      'はい、相談できます。会社の規模は問いません。',
  },
  {
    question: '助言だけですか、それとも作るところまで頼めますか？',
    answer:
      '助言だけでなく、開発まで頼めます。業務を自動で回す仕組みや、Web アプリの開発も受けています。',
  },
  {
    question: 'オンラインで相談できますか？福岡以外からでも頼めますか？',
    answer:
      'オンラインで相談できます。福岡以外の地域からのご相談も受けています。',
  },
  {
    question: 'LLMO の効果は、どうやって確かめますか？',
    answer:
      '始める前と後で比べます。AI 検索から来た人の数（Google アナリティクス）、検索での表示回数（Search Console）、ChatGPT などの AI 検索に質問したときに会社や商品がどう出るか、の3つを見ます。',
  },
  {
    question: 'LLMO とは何ですか？',
    answer:
      'LLMO（LLM Optimization）は、ChatGPT や Perplexity などの AI 検索に、会社や商品の情報が正しく出るようにする取り組みです。サイトの構成を整え、AI 向けに中身をまとめた公開ファイル（llms.txt など）を置きます。このサイトも同じやり方で作っています。',
  },
  {
    question: '相談はどう進みますか？',
    answer:
      'info@propel-lab.co.jp に、メールで相談の内容をお送りください。内容を伺ったうえで、こちらから進め方をお伝えします。',
  },
  {
    question: '代表者の経歴を教えてください。',
    answer:
      '代表社員の井本賢はソフトウェアエンジニアです。ロボットの制御から始まり、Android・Web アプリの開発を経て、今は AI エージェントを安定して動かす仕組みづくりと、そこで分かったことを本にまとめることに取り組んでいます。詳しい経歴は LinkedIn（https://www.linkedin.com/in/kenimo49）にあります。',
  },
];

const en: QA[] = [
  {
    question: 'What kind of company is Propel-Lab?',
    answer:
      'Propel-Lab LLC is a company based in Fukuoka, Japan. We have three lines of work: technical support (such as automating work with AI and advising on a product\'s technical architecture), building and running our own web apps and AI-operated media, and writing technical books and courses. In technical support, we only propose methods that we have run on our own products and seen work.',
  },
  {
    question: 'What can I ask for in technical support?',
    answer:
      'Four things. Automating work with AI (turning work done by hand into something that runs on its own with AI and scripts). Content promotion strategy (deciding what to publish where, across articles, books, and social media, based on measured data). LLMO (making sure AI search shows accurate information about your company and products). Technical architecture advice for products (advice that fits whether it is an internal business system or a service for the general public).',
  },
  {
    question: 'Can small companies or sole proprietors ask for help?',
    answer:
      'Yes. We take consultations regardless of company size.',
  },
  {
    question: 'Do you only give advice, or can you also build things?',
    answer:
      'We also handle development, not just advice. This includes systems that run work automatically and web app development.',
  },
  {
    question: 'Can I consult online? Can you work with clients outside Fukuoka?',
    answer:
      'Yes, consultations can be held online, and we work with clients outside Fukuoka as well.',
  },
  {
    question: 'How do you check the effect of LLMO?',
    answer:
      'We compare before and after. We look at three things: the number of visitors coming from AI search (Google Analytics), how often the site appears in search (Search Console), and how your company and products show up when we ask AI search such as ChatGPT.',
  },
  {
    question: 'What is LLMO?',
    answer:
      'LLMO (LLM Optimization) is the work of making sure AI search, such as ChatGPT and Perplexity, shows accurate information about your company and products. It means organizing the structure of your site and publishing files that summarize its content for AI (such as llms.txt). This site is built the same way.',
  },
  {
    question: 'How does a consultation work?',
    answer:
      'Send the details of what you would like to discuss by email to info@propel-lab.co.jp. After reading it, we will reply with how we can proceed.',
  },
  {
    question: 'Tell me about the founder.',
    answer:
      'Ken Imoto, the representative member, is a software engineer. He started in robot control, moved on to Android and web app development, and now works on building the systems that keep AI agents running reliably, and on writing books about what he learns. Full background on LinkedIn: https://www.linkedin.com/in/kenimo49',
  },
];

function toFaqSchema(items: QA[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: it.answer,
      },
    })),
  };
}

export const faqSchemaJa = toFaqSchema(ja);
export const faqSchemaEn = toFaqSchema(en);

/** 表示用 (FAQコンポーネント等から参照) */
export const faqItemsJa = ja;
export const faqItemsEn = en;
