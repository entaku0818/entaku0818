import type { Lang } from '../content/profile'

export const siteNavigation = [
  { key: 'home', path: '' },
  { key: 'personal', path: '/personal' },
  { key: 'articles', path: '/articles' },
] as const

export type SitePath = (typeof siteNavigation)[number]['path']

/** Pages Router のロケールに合わせ、英語のパスにだけ接頭辞を付ける。 */
export const localePath = (lang: Lang, path: SitePath) =>
  lang === 'en' ? `/en${path}` : path || '/'

export const contactHref = (lang: Lang, path: SitePath) =>
  path === '' ? '#contact' : `${localePath(lang, '')}#contact`
