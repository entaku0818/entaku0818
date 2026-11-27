import labels from '../content/labels'
import useActiveSection from '../hocks/useActiveSection'
import type { Lang } from '../content/profile'
import { pageContainerClass } from './pageLayout'
import {
  contactHref,
  localePath,
  siteNavigation,
  type SitePath,
} from './siteNavigation'

export type HeaderSection = { id: string; label: string }

type HeaderProps = {
  lang: Lang
  path: SitePath
  sections?: HeaderSection[]
}

export const Header = ({ lang, path, sections = [] }: HeaderProps) => {
  const l = labels[lang]
  const otherLang: Lang = lang === 'ja' ? 'en' : 'ja'
  const activeId = useActiveSection(sections.map(({ id }) => id))

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-hairline/70 bg-white/95 backdrop-blur-xl">
      <div
        className={`${pageContainerClass} md:flex md:items-center md:justify-between md:gap-6`}
      >
        <div className="flex h-(--header-row-height) items-center justify-between gap-6">
          <a
            href={localePath(lang, '')}
            className="inline-flex min-h-10 items-center text-base font-semibold tracking-[0.18em] text-ink transition-colors hover:text-accent"
          >
            ENTAKU
          </a>
          <a
            href={localePath(otherLang, path)}
            hrefLang={otherLang}
            lang={otherLang}
            className="inline-flex min-h-10 items-center px-2 text-sm font-medium whitespace-nowrap text-accent hover:underline"
          >
            {l.switchLangLabel}
          </a>
        </div>

        <div className="flex h-(--header-subnav-height) items-center justify-between gap-2 md:h-(--header-row-height) md:gap-6">
          <nav
            aria-label={l.nav.primaryLabel}
            className="flex h-full items-stretch gap-1 sm:gap-3"
          >
            {siteNavigation.map(({ key, path: tabPath }) => (
              <a
                key={key}
                href={localePath(lang, tabPath)}
                aria-current={path === tabPath ? 'page' : undefined}
                className="inline-flex items-center border-b-2 border-transparent px-2 text-sm font-medium whitespace-nowrap text-ink/70 transition-colors hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink sm:px-3"
              >
                {l.nav[key]}
              </a>
            ))}
          </nav>
          <a
            href={contactHref(lang, path)}
            className="inline-flex min-h-9 shrink-0 items-center rounded-full bg-accent px-3 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-accent-hover md:px-5 md:text-sm"
          >
            {l.nav.contact}
          </a>
        </div>
      </div>

      {sections.length > 0 && (
        <div className="hidden h-(--header-subnav-height) border-t border-hairline/50 md:block">
          <nav
            aria-label={l.nav.sectionsLabel}
            className={`${pageContainerClass} flex h-full items-stretch justify-end gap-5`}
          >
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeId === id ? 'location' : undefined}
                className="inline-flex items-center border-b border-transparent px-1 text-sm whitespace-nowrap text-ink/70 transition-colors hover:text-ink aria-[current=location]:border-ink aria-[current=location]:text-ink"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
