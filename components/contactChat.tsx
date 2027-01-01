import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'

const topics = {
  app: [
    '📱',
    'アプリを作りたい',
    'いいですね！大好物です。どこまで決まってます？',
  ],
  improve: [
    '🛠️',
    '既存のサービスを改善したい',
    '「新機能、使ってるのは開発者だけかも」…僕も耳が痛いです。一緒に数字を見てみましょう！',
  ],
  idea: [
    '🤔',
    'アイデアの壁打ちがしたい',
    '壁役、やります！たまにこっちからもボールを投げます。',
  ],
  beer: [
    '🍺',
    'とりあえず飲みに行きたい',
    '乾杯しましょう！お店の要件定義は「おいしい」でいきましょう。',
  ],
  visit: [
    '👀',
    'ちょっと覗きにきただけ',
    'いらっしゃいませ！見るだけ大歓迎です。気づいたらこんなに作ってました。',
  ],
} as const
const stages = {
  start: [
    '💡',
    '思いついたばかり',
    '忘れないうちにメモしましょう！「すごいアプリ」とだけ書くと、明日の自分が困ります。',
  ],
  ready: [
    '📝',
    '仕様は決まっている',
    'もう仕様が！あとは僕の腕の見せどころですね。キーボードを温めておきます。',
  ],
  urgent: [
    '🚀',
    'もう明日にはリリースしたい',
    'ちょっと待ってください（笑）まずはお話を聞かせてください。',
  ],
} as const
type Choice = readonly [icon: string, label: string, reply?: string]
const buttons = (...labels: string[]): Choice[] =>
  labels.map((label) => ['', label])
const questions = {
  topic: [
    'ご用件',
    'こんにちは！今日はどんなご用件ですか？',
    Object.values(topics),
  ],
  stage: ['進捗', '', Object.values(stages)],
  platform: [
    '対象',
    'どの環境で使いたいですか？',
    buttons('iOS', 'Android', '両方', 'Web', '相談したい'),
  ],
  request: [
    '依頼内容',
    'どこからお手伝いしましょう？',
    buttons('設計から', '実装', '見積もり', 'まず相談'),
  ],
  issue: [
    '課題',
    'いま一番困っているのは？',
    buttons(
      '初回登録で離脱が多い',
      '継続率が低い',
      '課金につながらない',
      '計測ができていない',
      '動作が遅い・落ちる',
    ),
  ],
  theme: [
    '相談テーマ',
    '何から一緒に考えましょう？',
    buttons(
      '誰のどんな課題を解くか',
      '最初に作る機能',
      '技術の選び方',
      '収益化',
    ),
  ],
  drink: [
    '話題',
    '乾杯のあとは何の話をしましょう？',
    buttons(
      '個人開発の裏話',
      'エンジニアのキャリア',
      '最近ハマっていること',
      '当日のノリで',
    ),
  ],
  budget: [
    '予算',
    'ご予算はどのくらいですか？',
    buttons('50万円未満', '50万〜150万円', '150万円超', '未定'),
  ],
} as const
type Question = keyof typeof questions
export type Answer = { question: Question; choice: Choice }
const paths: Record<keyof typeof topics, Question[]> = {
  app: ['stage', 'platform', 'request', 'budget'],
  improve: ['issue', 'budget'],
  idea: ['theme', 'budget'],
  beer: ['drink'],
  visit: [],
}
export function conversation(answers: Answer[]) {
  const topic = (Object.keys(topics) as (keyof typeof topics)[]).find(
    (key) => topics[key] === answers[0]?.choice,
  )
  const current = topic ? paths[topic][answers.length - 1] : 'topic'
  const visiting = topic === 'visit'
  const message = answers
    .filter((a) => a.question !== 'budget')
    .map((a) => questions[a.question][0] + '：' + a.choice[1])
    .join('\n')
  const budget = answers.find((a) => a.question === 'budget')?.choice[1] ?? ''
  return { current, visiting, complete: !current && !visiting, message, budget }
}

const reducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function ContactChat({
  children,
  answers,
  move,
  disabled,
  chat,
}: {
  children: ReactNode
  answers: Answer[]
  move: (next: Answer[]) => void
  disabled: boolean
  chat: ReturnType<typeof conversation>
}) {
  const latest = useRef<HTMLDivElement>(null)
  const [typing, setTyping] = useState(false)
  const timer = useRef<number | null>(null)
  const previous = useRef(answers)
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )
  useEffect(() => {
    if (typing || previous.current === answers) return
    const forward = answers.length > previous.current.length
    previous.current = answers
    latest.current?.focus({ preventScroll: true })
    latest.current?.scrollIntoView?.({
      block: 'start',
      behavior: forward && !reducedMotion() ? 'smooth' : 'instant',
    })
  }, [answers, typing])

  const select = (answer: Answer) => {
    if (timer.current !== null || disabled) return
    if (!reducedMotion()) {
      setTyping(true)
      timer.current = window.setTimeout(() => {
        timer.current = null
        setTyping(false)
      }, 300)
    }
    move([...answers, answer])
  }
  const back = () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = null
    setTyping(false)
    move(answers.slice(0, -1))
  }
  const { current, visiting, message, budget } = chat
  const last = answers[answers.length - 1]
  const left =
    'max-w-[90%] self-start rounded-2xl rounded-tl-sm bg-surface px-4 py-3 text-ink'
  return (
    <>
      <div className="mb-6 flex flex-col gap-3 rounded-3xl border border-hairline bg-white p-4 sm:p-8">
        <div className="flex items-center gap-2 font-medium text-ink">
          <Image src="/entaku.png" alt="" width={44} height={44} unoptimized />
          entaku
        </div>
        {answers.map(({ question, choice }, i) => (
          <div key={question} className="flex flex-col gap-3">
            <p className={left}>
              {answers[i - 1]?.choice[2]}
              {questions[question][1]}
            </p>
            <p className="max-w-[90%] self-end rounded-2xl rounded-tr-sm bg-ink px-4 py-3 text-white">
              {choice[1]}
            </p>
          </div>
        ))}
        <div
          ref={latest}
          tabIndex={-1}
          className="flex scroll-mt-24 flex-col gap-3"
        >
          {typing ? (
            <div role="status" className={left}>
              <span className="sr-only">入力中</span>
              <span aria-hidden="true" className="flex gap-1 py-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-2 rounded-full bg-muted motion-safe:animate-bounce"
                    style={{
                      animationDuration: '400ms',
                      animationDelay: i * 60 + 'ms',
                    }}
                  />
                ))}
              </span>
            </div>
          ) : visiting ? (
            <>
              <p className={left}>{last.choice[2]}</p>
              <a className="self-start py-3 text-accent underline" href="#apps">
                個人開発一覧を見る
              </a>
            </>
          ) : current ? (
            <>
              <p className={left}>
                {last?.choice[2]}
                {questions[current][1]}
              </p>
              <div
                role="group"
                aria-label={questions[current][0]}
                className="grid gap-2"
              >
                <span className="text-sm font-medium text-muted">
                  ボタンをひとつ選んでください
                </span>
                {questions[current][2].map((choice: Choice) => (
                  <button
                    key={choice[1]}
                    type="button"
                    disabled={disabled}
                    className="flex min-h-12 items-center gap-2 rounded-xl border border-accent px-4 py-3 text-left font-medium text-accent hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent"
                    onClick={() => select({ question: current, choice })}
                  >
                    {choice[0] && <span aria-hidden="true">{choice[0]}</span>}
                    {choice[1]}
                    <span aria-hidden="true" className="ml-auto">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className={left}>
              <strong>送信内容の確認</strong>
              <p className="my-2 whitespace-pre-line">
                {message}
                {budget && '\n予算：' + budget}
              </p>
              ありがとうございます！この内容でよければ、下にお名前と返信用のメールアドレスを入力して「送信する」を押してください。
            </div>
          )}
          {last && (
            <button
              type="button"
              disabled={disabled}
              className="min-h-12 self-end px-3 text-accent underline"
              onClick={back}
            >
              戻る
            </button>
          )}
        </div>
      </div>
      {!typing && children}
    </>
  )
}
