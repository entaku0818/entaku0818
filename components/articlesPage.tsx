import Head from 'next/head'
import ArticleCard from './articleCard'
import { PageIntro, pageContainerClass } from './pageLayout'
import SiteLayout from './siteLayout'
import { profiles } from '../content/profile'
import labels from '../content/labels'
import type Article from '../data_class/article'
import type { Lang } from '../content/profile'
import type { JSX } from 'react'

export type ArticlesPageProps = {
  lang: Lang
  articles: Article[]
}

export const ArticlesPage = ({
  lang,
  articles,
}: ArticlesPageProps): JSX.Element => {
  const profile = profiles[lang]
  const l = labels[lang]

  return (
    <SiteLayout lang={lang} path="/articles">
      <Head>
        <title>{`${l.articlesTitle} - ${profile.name}`}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <PageIntro
        title={l.articlesTitle}
        eyebrow={l.articlesCount(articles.length)}
      >
        {l.articlesNote && <p>{l.articlesNote}</p>}
      </PageIntro>
      <div className={`${pageContainerClass} py-10 sm:py-16`}>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {articles.map((article, index) => (
            <li key={`${article.url}-${index}`} className="min-w-0">
              <ArticleCard article={article} readLabel={l.readArticle} />
            </li>
          ))}
        </ul>
      </div>
    </SiteLayout>
  )
}

export default ArticlesPage
