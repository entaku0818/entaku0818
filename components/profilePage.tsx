import Head from 'next/head'
import SiteLayout from './siteLayout'
import {
  cardClass,
  pageContainerClass,
  pageTitleClass,
  tagClass,
} from './pageLayout'
import AppSection from './appSection'
import ContactForm from './contactForm'
import Reveal from './reveal'
import useCountUp from '../hocks/useCountUp'
import { featuredApps, profiles } from '../content/profile'
import labels from '../content/labels'
import type { HeroStat } from '../content/labels'
import type { Lang, TechCategory } from '../content/profile'
import type { JSX, ReactNode } from 'react'

const Tags = ({ tech }: { tech: TechCategory[] }) => (
  <div className="mt-2 flex flex-wrap gap-1.5">
    {tech
      .flatMap((category) => category.items)
      .map((item) => (
        <span key={item} className={tagClass}>
          {item}
        </span>
      ))}
  </div>
)

const inlineLinkPattern = /\[([^\]]+)\]\(([^)]+)\)/g

/** プロフィールデータの文中に書かれた `[表示名](URL)` をリンクとして描画する */
const InlineMarkdown = ({ children }: { children: string }) => {
  const nodes: (string | JSX.Element)[] = []
  let lastIndex = 0

  for (const match of children.matchAll(inlineLinkPattern)) {
    const [matched, label, url] = match
    const index = match.index ?? 0
    if (index > lastIndex) nodes.push(children.slice(lastIndex, index))
    nodes.push(
      <a
        key={`${url}-${index}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent hover:text-accent-hover"
      >
        {label}
      </a>,
    )
    lastIndex = index + matched.length
  }
  nodes.push(children.slice(lastIndex))

  return <>{nodes}</>
}

const BulletItem = ({ children }: { children: JSX.Element | string }) => (
  <li className="flex items-start gap-3">
    <span
      aria-hidden="true"
      className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-hairline"
    />
    <span className="text-sm leading-relaxed text-ink/70">{children}</span>
  </li>
)

const SubHeading = ({ children }: { children: string }) => (
  <h4 className="mb-2 text-xs font-semibold tracking-[0.15em] text-muted uppercase">
    {children}
  </h4>
)

/** できることセクション下部（概要・年表・技術略歴）の小見出し */
const AboutHeading = ({ children }: { children: string }) => (
  <h3 className="mb-6 text-xs font-semibold tracking-[0.15em] text-muted uppercase">
    {children}
  </h3>
)

const Card = ({ children }: { children: ReactNode }) => (
  <div className={`${cardClass} p-6 sm:p-8`}>{children}</div>
)

const ExternalLink = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-sm text-accent transition-colors hover:text-accent-hover"
  >
    {label} ›
  </a>
)

/** セクションの見出し。中央寄せにも左寄せにもできる */
const SectionHeading = ({
  eyebrow,
  title,
  lead,
  centered = false,
}: {
  eyebrow: string
  title: string
  lead?: string
  centered?: boolean
}) => (
  <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">
      {eyebrow}
    </p>
    <h2 className="wrap-jp mt-4 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">
      {title}
    </h2>
    {lead && (
      <p className="wrap-jp mt-5 text-lg leading-relaxed text-muted sm:text-xl">
        {lead}
      </p>
    )}
  </div>
)

/** ヒーローの数字。画面に入るとカウントアップする */
const Stat = ({ stat }: { stat: HeroStat }) => {
  const { ref, display } = useCountUp(stat.value, { decimals: stat.decimals })

  return (
    <div className="text-center">
      <p className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        {stat.prefix && (
          <span className="text-2xl text-muted sm:text-3xl">{stat.prefix}</span>
        )}
        <span ref={ref}>{display}</span>
        {stat.suffix && (
          <span className="text-2xl text-muted sm:text-3xl">{stat.suffix}</span>
        )}
      </p>
      <p className="mx-auto mt-3 max-w-[15rem] text-xs leading-snug text-muted">
        {stat.label}
      </p>
    </div>
  )
}

/** 職歴などの長い内容を畳んでおくブロック */
const Fold = ({
  title,
  children,
}: {
  title: string
  children: ReactNode
}): JSX.Element => (
  <details className="group border-b border-hairline/70">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left text-lg text-ink transition-colors hover:text-accent">
      {title}
      <span
        aria-hidden="true"
        className="text-2xl leading-none font-light text-muted transition-transform duration-300 group-open:rotate-45"
      >
        +
      </span>
    </summary>
    <div className="pb-10">{children}</div>
  </details>
)

/**
 * 得意なことは「見出し — 説明」の形で書かれていることがある。
 * その形なら2つに分けて、見出しを大きく・説明を小さく出す。
 */
const splitStatement = (statement: string): [string, string?] => {
  const separator = statement.indexOf(' — ')
  if (separator === -1) return [statement]
  return [statement.slice(0, separator), statement.slice(separator + 3)]
}

/** OGP画像は言語に関わらず同じエンドポイントを使う */
const ogImageUrl = `${profiles.ja.siteUrl}/api/og`

export const ProfilePage = ({ lang }: { lang: Lang }): JSX.Element => {
  const profile = profiles[lang]
  const l = labels[lang]
  const title = `${profile.name} - ${profile.role}`
  // セクションを取るのは featured のものだけ。README には残り全部が載る
  const featured = featuredApps(profile)
  // 累計DLは確認済みの下限。根拠と範囲はdocsに記録する。
  const stats = l.hero.stats()

  const sections = [
    { id: 'apps', label: l.nav.apps },
    { id: 'about', label: l.nav.about },
    { id: 'contact', label: l.nav.contact },
  ]

  return (
    <SiteLayout lang={lang} path="" sections={sections}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={profile.description} />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={profile.siteUrl} />
        <link rel="alternate" hrefLang="ja" href={profiles.ja.siteUrl} />
        <link rel="alternate" hrefLang="en" href={profiles.en.siteUrl} />
        {/* OGP */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={profile.description} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:url" content={profile.siteUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={profile.name} />
        <meta
          property="og:locale"
          content={lang === 'ja' ? 'ja_JP' : 'en_US'}
        />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={profile.twitterId} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={profile.description} />
        <meta name="twitter:image" content={ogImageUrl} />
      </Head>

      {/* Hero */}
      <section className="bg-white">
        <div
          className={`${pageContainerClass} pt-14 pb-20 text-center sm:pt-20 sm:pb-28`}
        >
          <Reveal>
            <p className="text-sm text-muted">{profile.name}</p>
            <h1
              className={`${pageTitleClass} mx-auto mt-6 max-w-4xl lg:text-7xl`}
            >
              {l.hero.headline}
            </h1>
            <p className="mt-6 text-lg font-medium tracking-tight text-muted sm:text-2xl">
              {l.hero.stack}
            </p>
            <p className="wrap-jp mx-auto mt-7 max-w-2xl text-base leading-relaxed text-pretty text-ink/70 sm:text-lg">
              {l.hero.lead}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-11 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
              <a
                href="#contact"
                className="w-full max-w-xs rounded-full bg-accent px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-accent-hover sm:w-auto"
              >
                {l.hero.primaryCta}
              </a>
              <a
                href="#apps"
                className="group inline-flex items-center gap-1.5 text-base font-medium text-accent transition-colors hover:text-accent-hover"
              >
                {l.hero.secondaryCta}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  ›
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <dl className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-12 border-t border-hairline/70 pt-14 sm:grid-cols-2 sm:gap-8">
              {stats.map((stat) => (
                <Stat key={stat.label} stat={stat} />
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 個人開発: 1セクション1アプリ */}
      <div id="apps">
        <section className="bg-white">
          <div className={`${pageContainerClass} pt-10 pb-4 sm:pt-16`}>
            <Reveal>
              <SectionHeading
                eyebrow={l.apps.eyebrow}
                title={l.apps.title}
                lead={l.apps.lead}
                centered
              />
            </Reveal>
          </div>
        </section>
        {featured.map((app, index) => (
          <AppSection key={app.name} app={app} lang={lang} index={index} />
        ))}
      </div>

      <section aria-labelledby="annual-activity-title" className="bg-surface">
        <div className={`${pageContainerClass} py-16 sm:py-24`}>
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">
              GitHub Wrapped 2026
            </p>
            <h2
              id="annual-activity-title"
              className="wrap-jp mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              {l.annualActivity.title}
            </h2>
            <p className="wrap-jp mt-4 leading-relaxed text-muted">
              {l.annualActivity.lead}
            </p>
            <a
              href="https://git-wrapped.com/2026/entaku0818"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <img
                src="https://git-wrapped.com/api/github/wrapped-card?username=entaku0818&theme=0"
                alt={l.annualActivity.alt}
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-2xl"
              />
            </a>
            <div className="mt-5">
              <ExternalLink
                href="https://git-wrapped.com/2026/entaku0818"
                label={l.annualActivity.link}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white">
        <div className={`${pageContainerClass} py-24 sm:py-32`}>
          <Reveal>
            <SectionHeading
              eyebrow={l.about.eyebrow}
              title={l.about.title}
              centered
            />
          </Reveal>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
            {profile.specialties.map((item, index) => {
              const [title, description] = splitStatement(item)

              return (
                <Reveal key={item} delay={index * 100} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl bg-surface p-7 sm:p-8">
                    <p className="text-xs font-semibold tracking-[0.2em] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-7 text-xl leading-snug font-semibold tracking-tight text-ink wrap-jp">
                      {title}
                    </h3>
                    {description && (
                      <p className="mt-4 text-sm leading-relaxed text-muted wrap-jp">
                        {description}
                      </p>
                    )}
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Reveal は className を内側に付けるので、グリッドの列指定は外側の div に置く */}
          <div className="mx-auto mt-24 grid max-w-5xl grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <AboutHeading>{l.overview}</AboutHeading>
                <ul className="space-y-4">
                  {profile.summary.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
                      />
                      <span className="wrap-jp leading-relaxed text-ink/80">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div>
              <Reveal delay={120}>
                <AboutHeading>{l.timeline}</AboutHeading>
                <ol className="border-l border-hairline">
                  {profile.timeline.map((entry) => (
                    <li
                      key={`${entry.period}-${entry.title}`}
                      className="relative pb-6 pl-6 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-[7px] -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-white bg-hairline"
                      />
                      <p className="text-xs font-semibold tracking-wide text-muted tabular-nums">
                        {entry.period}
                      </p>
                      <p className="wrap-jp mt-1 font-semibold text-ink">
                        {entry.title}
                      </p>
                      {entry.detail && (
                        <p className="wrap-jp mt-1 text-sm leading-relaxed text-muted">
                          {entry.detail}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-5xl">
            <Reveal>
              <AboutHeading>{l.technicalBackground}</AboutHeading>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.techStack.map((category, index) => (
                <div key={category.label}>
                  <Reveal delay={(index % 3) * 80}>
                    <div className="rounded-2xl bg-surface p-6">
                      <p className="text-sm font-semibold text-ink">
                        {category.label}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full bg-white px-3 py-1 text-xs text-ink/70"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-surface">
        <div className={`${pageContainerClass} py-24 sm:py-32`}>
          <Reveal>
            <SectionHeading
              eyebrow={l.contact.eyebrow}
              title={l.contact.title}
              lead={l.contact.lead}
              centered
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="mx-auto mt-14 max-w-3xl">
              <ContactForm lang={lang} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 職歴・登壇・コミュニティ */}
      <section className="bg-white">
        <div className={`${pageContainerClass} py-24 sm:py-32`}>
          <Reveal>
            <SectionHeading
              eyebrow={l.more.eyebrow}
              title={l.more.title}
              lead={l.more.lead}
            />
          </Reveal>

          <div className="mt-14 border-t border-hairline/70">
            <Reveal>
              <Fold title={l.experience}>
                <div className="space-y-5">
                  {profile.experiences.map((experience) => (
                    <Card key={experience.company}>
                      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-ink">
                            {experience.company}
                          </h3>
                          <p className="mt-1 text-sm text-muted">
                            {experience.period}
                          </p>
                        </div>
                        <ExternalLink href={experience.url} label={l.website} />
                      </div>
                      <div className="space-y-5">
                        <div>
                          <SubHeading>{l.projectOverview}</SubHeading>
                          <p className="text-sm leading-relaxed text-ink/70">
                            {experience.overview}
                          </p>
                        </div>
                        <div>
                          <SubHeading>{l.achievements}</SubHeading>
                          <div className="space-y-4">
                            {experience.highlights.map((highlight) => (
                              <div key={highlight.title ?? highlight.points[0]}>
                                {highlight.title && (
                                  <p className="mb-2 text-sm font-semibold text-ink">
                                    {highlight.title}
                                  </p>
                                )}
                                <ul className="space-y-2">
                                  {highlight.points.map((point) => (
                                    <BulletItem key={point}>
                                      <InlineMarkdown>{point}</InlineMarkdown>
                                    </BulletItem>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                        {experience.deliverables && (
                          <div>
                            <SubHeading>{l.deliverables}</SubHeading>
                            <ul className="space-y-2">
                              {experience.deliverables.map((deliverable) => (
                                <BulletItem key={deliverable.url}>
                                  <span>
                                    <a
                                      href={deliverable.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-accent hover:text-accent-hover"
                                    >
                                      {deliverable.name}
                                    </a>
                                    {deliverable.description
                                      ? ` - ${deliverable.description}`
                                      : ''}
                                  </span>
                                </BulletItem>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div>
                          <SubHeading>{l.tech}</SubHeading>
                          <Tags tech={experience.tech} />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Fold>
            </Reveal>

            <Reveal>
              <Fold title={l.sideProjects}>
                <div className="space-y-5">
                  {profile.sideProjects.map((project) => (
                    <Card key={project.title}>
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight text-ink">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-sm text-muted">
                            {project.period}
                          </p>
                        </div>
                        {project.url && (
                          <ExternalLink href={project.url} label={l.website} />
                        )}
                      </div>
                      <p className="mb-4 text-sm leading-relaxed text-ink/70">
                        {project.overview}
                      </p>
                      <div className="space-y-4">
                        <div>
                          <SubHeading>{l.achievements}</SubHeading>
                          <ul className="space-y-2">
                            {project.points.map((point) => (
                              <BulletItem key={point}>
                                <InlineMarkdown>{point}</InlineMarkdown>
                              </BulletItem>
                            ))}
                          </ul>
                        </div>
                        {project.tech && (
                          <div>
                            <SubHeading>{l.tech}</SubHeading>
                            <Tags
                              tech={[{ label: l.tech, items: project.tech }]}
                            />
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </Fold>
            </Reveal>

            <Reveal>
              <Fold title={l.talks}>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {profile.talks.map((talk) => (
                    <Card key={`${talk.event}-${talk.title}`}>
                      <p className="mb-2 text-xs font-semibold tracking-[0.15em] text-muted uppercase">
                        {talk.event}
                      </p>
                      <p className="mb-4 text-ink">
                        {lang === 'ja'
                          ? `「${talk.title}」`
                          : `“${talk.title}”`}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {talk.links.map((link) => (
                          <ExternalLink
                            key={link.url}
                            href={link.url}
                            label={link.label}
                          />
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </Fold>
            </Reveal>

            <Reveal>
              <Fold title={l.communities}>
                <div className="space-y-5">
                  {profile.communities.map((community) => (
                    <Card key={community.name}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold tracking-tight text-ink">
                          {community.name}
                        </h3>
                        <ExternalLink
                          href={community.url}
                          label={community.linkLabel}
                        />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ink/70">
                        {community.description}
                      </p>
                    </Card>
                  ))}
                </div>
              </Fold>
            </Reveal>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}

export default ProfilePage
