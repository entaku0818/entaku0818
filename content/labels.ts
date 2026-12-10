import type { Lang } from './profile'
import { lifetimeDownloadLowerBound } from './downloads'

/** ヒーローでカウントアップさせる数値。value は数、それ以外は飾り */
export type HeroStat = {
  value: number
  /** 小数点以下の桁数。省略時は整数として扱う */
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

/** フォームのバリデーションが返すエラーコード */
export type FieldErrorCode = 'required' | 'invalid_email' | 'too_long'

/** ページ側の見出しなど、プロフィールデータに含まれないUI文言 */
export type Labels = {
  overview: string
  technicalBackground: string
  timeline: string
  specialties: string
  talks: string
  communities: string
  experience: string
  sideProjects: string
  personalApps: string
  projectOverview: string
  achievements: string
  deliverables: string
  tech: string
  website: string
  personalEyebrow: string
  personalTitle: string
  articlesTitle: string
  articlesCount: (count: number) => string
  readArticle: string
  /** 記事本文が日本語であることの注記。日本語ページでは表示しない */
  articlesNote?: string
  /** 言語切り替えリンクの表示名。リンク先は Header が現在のパスから組み立てる */
  switchLangLabel: string
  nav: {
    primaryLabel: string
    sectionsLabel: string
    footerLabel: string
    apps: string
    about: string
    contact: string
    home: string
    personal: string
    articles: string
  }
  hero: {
    headline: string
    stack: string
    lead: string
    primaryCta: string
    secondaryCta: string
    stats: () => HeroStat[]
  }
  apps: {
    eyebrow: string
    title: string
    lead: string
    /** ストア未配信のアプリに付けるラベル */
    unreleased: string
    highlights: string
    /** スクリーンショットが無いアプリの端末モックに入れる文言 */
    placeholder: string
  }
  annualActivity: {
    title: string
    lead: string
    alt: string
    link: string
  }
  about: {
    eyebrow: string
    title: string
  }
  /** 職歴・登壇・コミュニティを畳んでおくセクション */
  more: {
    eyebrow: string
    title: string
    lead: string
  }
  contact: {
    eyebrow: string
    title: string
    lead: string
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    budget: string
    budgetPlaceholder: string
    message: string
    messagePlaceholder: string
    required: string
    optional: string
    submit: string
    submitting: string
    success: string
    successDetail: string
    /** 入力に不備があるとき。どの欄が悪いかは欄ごとに出す */
    invalid: string
    error: string
    notConfigured: string
    rateLimited: string
    privacy: string
    /** honeypot をスクリーンリーダーにだけ説明するラベル */
    honeypot: string
    fieldError: (code: FieldErrorCode) => string
  }
  footerNote: string
}

export const labels: Record<Lang, Labels> = {
  ja: {
    overview: '概要',
    technicalBackground: '技術略歴',
    timeline: '年表',
    specialties: '得意なこと',
    talks: '登壇歴',
    communities: 'コミュニティ活動',
    experience: '職歴',
    sideProjects: 'Side Projects',
    personalApps: '個人開発',
    projectOverview: 'プロジェクト概要',
    achievements: '実績・取り組み',
    deliverables: '主な成果物',
    tech: '利用技術',
    website: 'Website',
    personalEyebrow: 'About Me',
    personalTitle: 'Personal',
    articlesTitle: 'Articles',
    articlesCount: (count) => `${count}件`,
    readArticle: '記事を読む',
    switchLangLabel: 'English',
    nav: {
      primaryLabel: 'メインナビゲーション',
      sectionsLabel: 'ホーム内のセクション',
      footerLabel: 'フッターナビゲーション',
      apps: '個人開発',
      about: 'できること',
      contact: 'ご相談',
      home: 'Home',
      personal: 'Personal',
      articles: 'Articles',
    },
    hero: {
      headline: 'つくる。測る。改善する。',
      stack: 'Mobile ・ Web ・ Backend ・ Analytics',
      lead: 'フロントエンドからバックエンドまで、プロダクトを一貫して開発するエンジニアのentakuです。iOS・Android・Webの実装に加え、計測設計・データ分析・効果測定にも取り組み、開発と改善の両面からサービスを支えます。',
      primaryCta: '開発のご相談',
      secondaryCta: '個人開発を見る',
      stats: () => [
        {
          value: lifetimeDownloadLowerBound / 10000,
          prefix: '累計',
          suffix: '万DL以上',
          label: '個人開発アプリの累計ダウンロード数',
        },
        {
          value: 4.2,
          decimals: 1,
          label: 'シンプル録音の評価（日本・214件／2026年10月22日）',
        },
      ],
    },
    apps: {
      eyebrow: 'Personal Apps',
      title: '個人開発',
      lead: '仕事とは別に、自分で企画して App Store / Google Play に出しているアプリです。',
      unreleased: '未配信',
      highlights: '見どころ',
      placeholder: 'ストア未配信',
    },
    annualActivity: {
      title: '年間開発活動',
      lead: '2026年のGitHubでの開発活動を、GitHub Wrappedにまとめました。',
      alt: 'entaku0818のGitHub Wrapped 2026 開発活動サマリー',
      link: 'GitHub Wrapped 2026の詳細を見る',
    },
    about: {
      eyebrow: 'About',
      title: '開発と改善を、一貫して。',
    },
    more: {
      eyebrow: 'More',
      title: 'これまでの仕事',
      lead: '職歴・登壇・コミュニティ活動は、見たいものだけ開いてください。',
    },
    contact: {
      eyebrow: 'Contact',
      title: '開発のご相談',
      lead: 'アプリ・Web・バックエンドの開発から、計測設計やデータをもとにした改善まで。開発を中心に、必要に応じて設計のご相談にも対応します。作りたいものや、いま困っていることをお聞かせください。',
      name: 'お名前',
      namePlaceholder: '山田 太郎',
      email: '連絡先メールアドレス',
      emailPlaceholder: 'you@example.com',
      budget: 'ご予算感',
      budgetPlaceholder: '未定 / 〜50万円 / 50〜150万円 など',
      message: 'ご相談内容',
      messagePlaceholder:
        'つくりたいもの、現在の状況、希望スケジュールなどをお書きください。',
      required: '必須',
      optional: '任意',
      submit: '送信する',
      submitting: '送信中…',
      success: '送信しました。ありがとうございます。',
      successDetail: '2営業日以内にご返信します。',
      invalid: '入力内容をご確認ください。',
      error: '送信に失敗しました。時間をおいてもう一度お試しください。',
      notConfigured:
        'ただいまフォームからの送信を準備中です。お手数ですが X または GitHub からご連絡ください。',
      rateLimited:
        '短時間に送信が続いています。しばらく時間をおいてからお試しください。',
      privacy: 'いただいた内容は、ご相談への返信にのみ利用します。',
      honeypot: 'この欄は入力しないでください',
      fieldError: (code) =>
        ({
          required: '入力してください。',
          invalid_email: 'メールアドレスの形式で入力してください。',
          too_long: '文字数が多すぎます。',
        })[code],
    },
    footerNote: '開発から計測・改善まで、お気軽にご相談ください。',
  },
  en: {
    overview: 'Overview',
    technicalBackground: 'Tech stack',
    timeline: 'Timeline',
    specialties: 'What I do best',
    talks: 'Talks',
    communities: 'Community',
    experience: 'Experience',
    sideProjects: 'Side Projects',
    personalApps: 'Personal Apps',
    projectOverview: 'Project overview',
    achievements: 'Highlights',
    deliverables: 'Deliverables',
    tech: 'Tech stack',
    website: 'Website',
    personalEyebrow: 'About Me',
    personalTitle: 'Personal',
    articlesTitle: 'Articles',
    articlesCount: (count) =>
      `${count} ${count === 1 ? 'article' : 'articles'}`,
    readArticle: 'Read Article',
    articlesNote: 'The posts themselves are written in Japanese.',
    switchLangLabel: '日本語',
    nav: {
      primaryLabel: 'Main navigation',
      sectionsLabel: 'Home sections',
      footerLabel: 'Footer navigation',
      apps: 'Apps',
      about: 'About',
      contact: 'Contact',
      home: 'Home',
      personal: 'Personal',
      articles: 'Articles',
    },
    hero: {
      headline: 'Build. Measure. Improve.',
      stack: 'Mobile · Web · Backend · Analytics',
      lead: 'I’m entaku, a product engineer building across frontend and backend. Alongside iOS, Android and web development, I design measurement, analyze data and evaluate product changes to guide the next improvement.',
      primaryCta: 'Start a project',
      secondaryCta: 'See the apps',
      stats: () => [
        {
          value: lifetimeDownloadLowerBound / 1000,
          suffix: 'K+ downloads',
          label: 'Lifetime downloads of my apps',
        },
        {
          value: 4.2,
          decimals: 1,
          label:
            'Simple Voice Recorder rating (Japan, 214 ratings; Oct 22, 2026)',
        },
      ],
    },
    apps: {
      eyebrow: 'Personal Apps',
      title: 'Apps I ship',
      lead: 'Apps I design and publish to the App Store and Google Play on my own, outside of work.',
      unreleased: 'Not published',
      highlights: 'Highlights',
      placeholder: 'Not on the store',
    },
    annualActivity: {
      title: 'A year of building',
      lead: 'A look back at my 2026 development activity on GitHub with GitHub Wrapped.',
      alt: 'GitHub Wrapped 2026 development activity summary for entaku0818',
      link: 'Explore GitHub Wrapped 2026',
    },
    about: {
      eyebrow: 'About',
      title: 'From building to improving.',
    },
    more: {
      eyebrow: 'More',
      title: 'Work so far',
      lead: 'Experience, talks and community work — open whichever you want to read.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Start a project',
      lead: 'Apps, web interfaces and backends, or measurement and improvements informed by data. My focus is hands-on development, with design and architecture advice when needed. Tell me what you want to build or improve.',
      name: 'Your name',
      namePlaceholder: 'Jane Doe',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      budget: 'Budget',
      budgetPlaceholder: 'Not decided / under $5k / $5k–15k …',
      message: 'What would you like to build?',
      messagePlaceholder:
        'Tell me what you have in mind, where the project stands today and the timeline you are hoping for.',
      required: 'Required',
      optional: 'Optional',
      submit: 'Send',
      submitting: 'Sending…',
      success: 'Thanks — your message is on its way.',
      successDetail: "I'll get back to you within two business days.",
      invalid: 'Please check the fields above.',
      error: 'Sending failed. Please try again in a moment.',
      notConfigured:
        'The form is not accepting messages yet. Please reach me on X or GitHub in the meantime.',
      rateLimited: 'Too many messages in a row. Please try again a bit later.',
      privacy: 'I use what you send only to reply to your enquiry.',
      honeypot: 'Leave this field empty',
      fieldError: (code) =>
        ({
          required: 'This field is required.',
          invalid_email: 'Please enter a valid email address.',
          too_long: 'This is too long.',
        })[code],
    },
    footerNote:
      'Let’s talk about building, measuring and improving your product.',
  },
}

export default labels
