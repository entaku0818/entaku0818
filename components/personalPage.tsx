import Head from 'next/head'
import ReactMarkdown, { type Components } from 'react-markdown'
import type { JSX } from 'react'
import { profiles, type Lang } from '../content/profile'
import labels from '../content/labels'
import { PageIntro, pageContainerClass, cardClass } from './pageLayout'
import SiteLayout from './siteLayout'

const markdownComponents: Components = {
  h1: ({ node: _node, ...props }) => (
    <h2
      className="mt-10 mb-4 border-t border-hairline/60 pt-8 text-2xl font-semibold tracking-tight text-ink first:mt-0 first:border-0 first:pt-0 sm:mt-12"
      {...props}
    />
  ),
  h2: ({ node: _node, ...props }) => (
    <h3
      className="mt-7 mb-3 text-lg font-semibold tracking-tight text-ink"
      {...props}
    />
  ),
  h3: ({ node: _node, ...props }) => (
    <h4 className="mt-6 mb-3 font-semibold text-ink" {...props} />
  ),
  p: ({ node: _node, ...props }) => <p className="my-4" {...props} />,
  ul: ({ node: _node, ...props }) => (
    <ul className="my-4 list-disc space-y-2 ps-5" {...props} />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol className="my-4 list-decimal space-y-2 ps-5" {...props} />
  ),
  li: ({ node: _node, ...props }) => (
    <li
      className="marker:text-accent [&>ol]:my-2 [&>ul]:my-2 [&>ul]:list-[circle]"
      {...props}
    />
  ),
  blockquote: ({ node: _node, ...props }) => (
    <blockquote
      className="my-4 border-s-2 border-hairline ps-4 italic"
      {...props}
    />
  ),
  a: ({ node: _node, ...props }) => (
    <a
      className="text-accent underline decoration-accent/40 underline-offset-4 [overflow-wrap:anywhere] transition-colors hover:decoration-current"
      {...props}
    />
  ),
  hr: ({ node: _node, ...props }) => (
    <hr className="my-8 border-hairline/60" {...props} />
  ),
}

export type PersonalPageProps = {
  lang: Lang
  content: string
}

export const PersonalPage = ({
  lang,
  content,
}: PersonalPageProps): JSX.Element => {
  const profile = profiles[lang]
  const l = labels[lang]

  return (
    <SiteLayout lang={lang} path="/personal">
      <Head>
        <title>{`${l.personalTitle} - ${profile.name}`}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <PageIntro title={l.personalTitle} eyebrow={l.personalEyebrow} />

      <div className={`${pageContainerClass} py-10 sm:py-16`}>
        <div
          className={`${cardClass} wrap-jp mx-auto max-w-3xl px-5 py-8 text-base leading-relaxed text-ink/75 sm:px-10 sm:py-12 lg:px-14`}
        >
          <ReactMarkdown components={markdownComponents}>
            {content}
          </ReactMarkdown>
        </div>
      </div>
    </SiteLayout>
  )
}

export default PersonalPage
