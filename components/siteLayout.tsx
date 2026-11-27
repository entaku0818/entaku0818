import '@fortawesome/fontawesome-svg-core/styles.css'
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub'
import { faTwitter } from '@fortawesome/free-brands-svg-icons/faTwitter'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { ReactNode } from 'react'
import labels from '../content/labels'
import { profiles, type Lang } from '../content/profile'
import Header, { type HeaderSection } from './header'
import { pageContainerClass } from './pageLayout'
import {
  contactHref,
  localePath,
  siteNavigation,
  type SitePath,
} from './siteNavigation'

const SiteFooter = ({ lang, path }: { lang: Lang; path: SitePath }) => {
  const profile = profiles[lang]
  const l = labels[lang]
  const linkClass = 'transition-colors hover:text-ink hover:underline'

  return (
    <footer className="site-footer border-t border-hairline/70 bg-surface">
      <div
        className={`${pageContainerClass} flex flex-col items-center gap-6 py-14 text-center text-sm text-ink/70`}
      >
        <div>
          <p className="font-semibold tracking-[0.18em] text-ink">
            {profile.name.toUpperCase()}
          </p>
          <p className="mt-1.5">{profile.role}</p>
        </div>
        <p>{l.footerNote}</p>
        <nav
          aria-label={l.nav.footerLabel}
          className="flex flex-wrap justify-center gap-x-7 gap-y-2"
        >
          {siteNavigation.map(({ key, path: tabPath }) => (
            <a
              key={key}
              href={localePath(lang, tabPath)}
              aria-current={path === tabPath ? 'page' : undefined}
              className={`${linkClass} aria-[current=page]:font-semibold aria-[current=page]:text-ink`}
            >
              {l.nav[key]}
            </a>
          ))}
          <a href={contactHref(lang, path)} className={linkClass}>
            {l.nav.contact}
          </a>
        </nav>
        <div className="flex gap-4">
          <a
            href={profile.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white hover:text-ink"
          >
            <FontAwesomeIcon icon={faTwitter} />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white hover:text-ink"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
        </div>
      </div>
    </footer>
  )
}

const SiteLayout = ({
  lang,
  path,
  sections,
  children,
}: {
  lang: Lang
  path: SitePath
  sections?: HeaderSection[]
  children: ReactNode
}) => (
  <>
    <Header lang={lang} path={path} sections={sections} />
    <main
      className={`site-main min-w-0 flex-1 bg-white text-ink${sections?.length ? ' site-main--with-sections' : ''}`}
    >
      {children}
    </main>
    <SiteFooter lang={lang} path={path} />
  </>
)

export default SiteLayout
