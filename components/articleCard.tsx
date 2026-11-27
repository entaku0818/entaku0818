import { cardClass, tagClass } from './pageLayout'
import type Article from '../data_class/article'
import type { ArticleType } from '../data_class/article'
import type { JSX } from 'react'

type Props = {
  article: Article
  readLabel: string
}

const articleTypeIcons: Record<ArticleType, string> = {
  Qiita: '/qiita.png',
  Zenn: '/zenn.svg',
  Note: '/note.svg',
}

const ArticleCard = ({ article, readLabel }: Props): JSX.Element => {
  const icon = articleTypeIcons[article.type]

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className={`${cardClass} group flex h-full flex-col items-start gap-4 p-6 transition-colors hover:border-accent/50`}
    >
      <span className={tagClass}>
        {icon ? <img src={icon} alt="" width={16} height={16} /> : null}
        {article.type}
      </span>
      <h2 className="wrap-jp text-xl leading-snug font-semibold tracking-tight text-ink [overflow-wrap:anywhere] transition-colors group-hover:text-accent">
        {article.name}
      </h2>
      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        {readLabel}
        <span aria-hidden="true">↗</span>
      </span>
    </a>
  )
}

export default ArticleCard
