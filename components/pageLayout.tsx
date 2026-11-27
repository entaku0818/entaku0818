import type { ReactNode } from 'react'

export const pageContainerClass = 'mx-auto w-full max-w-6xl px-4 sm:px-6'
export const pageTitleClass =
  'wrap-jp text-[clamp(2.125rem,9.5vw,2.75rem)] leading-[1.06] font-semibold tracking-tight text-balance text-ink sm:text-6xl'
export const cardClass = 'rounded-2xl border border-hairline/70 bg-white'
export const tagClass =
  'inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-ink/70'

export const PageIntro = ({
  title,
  eyebrow,
  children,
}: {
  title: string
  eyebrow?: string
  children?: ReactNode
}) => (
  <div className="border-b border-hairline/70 bg-white">
    <div className={`${pageContainerClass} pt-14 pb-10 sm:pt-20 sm:pb-14`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-ink/70 uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className={pageTitleClass}>{title}</h1>
      {children && (
        <div className="mt-5 flex max-w-2xl flex-col gap-2 text-sm leading-relaxed text-ink/70">
          {children}
        </div>
      )}
    </div>
  </div>
)
