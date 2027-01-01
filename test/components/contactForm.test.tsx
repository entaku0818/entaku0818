import React from 'react'
import { act, fireEvent, render, screen, waitFor } from '../testUtils'
import ContactForm from '../../components/contactForm'
import labels from '../../content/labels'
import { HONEYPOT_FIELD } from '../../lib/contact'

const choose = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }))
const openConfirmation = () => {
  const view = render(<ContactForm lang="ja" />, {})
  choose('とりあえず飲みに行きたい')
  choose('当日のノリで')
  return view
}
const l = labels.ja.contact

const fill = ({
  name = '山田 太郎',
  email = 'taro@example.com',
}: { name?: string; email?: string } = {}) => {
  fireEvent.change(screen.getByLabelText(new RegExp(l.name)), {
    target: { value: name },
  })
  fireEvent.change(screen.getByLabelText(new RegExp(l.email)), {
    target: { value: email },
  })
}

const submit = () =>
  fireEvent.click(screen.getByRole('button', { name: new RegExp(l.submit) }))

const originalFetch = global.fetch

const originalMedia = window.matchMedia
beforeEach(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: true })
  global.fetch = jest.fn()
})

afterEach(() => {
  window.matchMedia = originalMedia
  jest.useRealTimers()
  global.fetch = originalFetch
  jest.restoreAllMocks()
})

const mockJson = (status: number, body: unknown) =>
  (global.fetch as jest.Mock).mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  })

describe('ContactForm validation', () => {
  it('shows an error on every empty required field without calling the API', async () => {
    openConfirmation()
    await act(async () => {
      submit()
    })

    expect(screen.getAllByText(l.fieldError('required'))).toHaveLength(2)
    // まとめの行は「送信に失敗」ではなく入力の確認を促す
    expect(screen.getByRole('alert').textContent).toBe(l.invalid)
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('rejects a malformed email address', async () => {
    openConfirmation()
    fill({ email: 'taro(at)example' })
    await act(async () => {
      submit()
    })

    expect(screen.getByText(l.fieldError('invalid_email'))).toBeTruthy()
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('marks the field it rejected with aria-invalid', async () => {
    openConfirmation()
    fill({ name: '' })
    await act(async () => {
      submit()
    })

    expect(
      screen.getByLabelText(new RegExp(l.name)).getAttribute('aria-invalid'),
    ).toBe('true')
    expect(
      screen.getByLabelText(new RegExp(l.email)).getAttribute('aria-invalid'),
    ).toBe('false')
  })

  it('keeps budget optional', async () => {
    mockJson(200, { ok: true })
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    expect(global.fetch).toHaveBeenCalled()
  })

  it('renders a honeypot field that is hidden from assistive tech', () => {
    const { container } = openConfirmation()
    const honeypot = container.querySelector(`input[name="${HONEYPOT_FIELD}"]`)

    expect(honeypot).toBeTruthy()
    expect(honeypot?.closest('[aria-hidden="true"]')).toBeTruthy()
    expect(honeypot?.getAttribute('tabindex')).toBe('-1')
  })
})

describe('ContactForm states', () => {
  it('sends what was typed to the API with the current language', async () => {
    mockJson(200, { ok: true })
    render(<ContactForm lang="en" />, {})

    const el = labels.en.contact
    fireEvent.change(screen.getByLabelText(new RegExp(el.name)), {
      target: { value: 'Jane' },
    })
    fireEvent.change(screen.getByLabelText(new RegExp(el.email)), {
      target: { value: 'jane@example.com' },
    })
    fireEvent.change(screen.getByLabelText(new RegExp(el.message)), {
      target: { value: 'Hello' },
    })
    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: new RegExp(el.submit) }),
      )
    })

    const [, init] = (global.fetch as jest.Mock).mock.calls[0]
    expect(JSON.parse(init.body)).toMatchObject({
      name: 'Jane',
      email: 'jane@example.com',
      message: 'Hello',
      lang: 'en',
    })
  })

  it('disables the button and shows the sending label while in flight', async () => {
    let resolve: (value: unknown) => void = () => {}
    ;(global.fetch as jest.Mock).mockReturnValue(
      new Promise((r) => {
        resolve = r
      }),
    )
    openConfirmation()
    fill()

    await act(async () => {
      submit()
    })

    const button = screen.getByRole('button', {
      name: new RegExp(l.submitting),
    })
    expect(button.hasAttribute('disabled')).toBe(true)

    await act(async () => {
      resolve({ ok: true, status: 200, json: async () => ({ ok: true }) })
    })
  })

  it('shows the success message once the API accepts it', async () => {
    mockJson(200, { ok: true })
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    await waitFor(() => expect(screen.getByText(l.success)).toBeTruthy())
    expect(screen.getByText(l.successDetail)).toBeTruthy()
  })

  it('explains that the form is not configured yet on a 503', async () => {
    mockJson(503, { ok: false, code: 'not_configured' })
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    await waitFor(() => expect(screen.getByText(l.notConfigured)).toBeTruthy())
  })

  it('explains a rate limit on a 429', async () => {
    mockJson(429, { ok: false, code: 'rate_limited' })
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    await waitFor(() => expect(screen.getByText(l.rateLimited)).toBeTruthy())
  })

  it('shows the generic failure when the request throws', async () => {
    ;(global.fetch as jest.Mock).mockRejectedValue(new Error('offline'))
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    await waitFor(() => expect(screen.getByText(l.error)).toBeTruthy())
  })

  it('tells the user to check the fields when the API rejects them', async () => {
    mockJson(400, {
      ok: false,
      code: 'invalid',
      errors: [{ field: 'email', code: 'invalid_email' }],
    })
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    await waitFor(() =>
      expect(screen.getByRole('alert').textContent).toBe(l.invalid),
    )
  })

  it('surfaces the field errors the API sends back', async () => {
    mockJson(400, {
      ok: false,
      code: 'invalid',
      errors: [{ field: 'email', code: 'invalid_email' }],
    })
    openConfirmation()
    fill()
    await act(async () => {
      submit()
    })

    await waitFor(() =>
      expect(screen.getByText(l.fieldError('invalid_email'))).toBeTruthy(),
    )
  })
})

describe('Japanese contact chat', () => {
  const app = 'アプリを作りたい'
  const improve = '既存のサービスを改善したい'
  const beer = 'とりあえず飲みに行きたい'
  it.each([
    { path: [app, '思いついたばかり', 'iOS', '設計から'], budget: '未定' },
    {
      path: [app, '仕様は決まっている', 'Android', '実装'],
      budget: '50万円未満',
    },
    {
      path: [app, 'もう明日にはリリースしたい', '両方', '見積もり'],
      budget: '50万〜150万円',
    },
    {
      path: [app, '仕様は決まっている', 'Web', 'まず相談'],
      budget: '150万円超',
    },
    {
      path: [app, '思いついたばかり', '相談したい', 'まず相談'],
      budget: '未定',
    },
    { path: [improve, '継続率が低い'], budget: '未定' },
    { path: ['アイデアの壁打ちがしたい', '収益化'], budget: '50万円未満' },
    { path: [beer, '個人開発の裏話'], budget: '' },
  ])('confirms and submits $path', async ({ path, budget }) => {
    mockJson(200, { ok: true })
    const { container } = render(<ContactForm lang="ja" />, {})
    for (const choice of [...path, budget].filter(Boolean)) {
      expect(screen.queryByRole('textbox')).toBeNull()
      expect(screen.queryByText('直接入力する')).toBeNull()
      choose(choice)
      expect(document.activeElement?.getAttribute('tabindex')).toBe('-1')
    }
    expect(container.querySelector('textarea,input[name="budget"]')).toBeNull()
    expect(screen.getAllByRole('textbox')).toHaveLength(2)
    expect(screen.getByText('送信内容の確認')).toBeTruthy()
    fill()
    expect(global.fetch).not.toHaveBeenCalled()
    await act(async () => {
      submit()
    })
    expect(global.fetch).toHaveBeenCalledTimes(1)
    const [url, init] = (global.fetch as jest.Mock).mock.calls[0]
    expect(url).toBe('/api/contact')
    const data = JSON.parse(init.body)
    expect(data).toMatchObject({
      lang: 'ja',
      budget,
      name: '山田 太郎',
      email: 'taro@example.com',
    })
    expect(
      data.message.split('\n').map((line: string) => line.split('：')[1]),
    ).toEqual(path)
  })
  it('removes obsolete answers when changing branches', async () => {
    mockJson(200, { ok: true })
    const { container } = render(<ContactForm lang="ja" />, {})
    choose('ちょっと覗きにきただけ')
    expect(screen.getByRole('link').getAttribute('href')).toBe('#apps')
    expect(screen.queryByRole('textbox')).toBeNull()
    ;[
      '戻る',
      improve,
      '継続率が低い',
      '150万円超',
      '戻る',
      '戻る',
      '戻る',
      beer,
      '当日のノリで',
    ].forEach(choose)
    expect(container.textContent).not.toMatch(/継続率|150万円|既存のサービス/)
    fill()
    await act(async () => {
      submit()
    })
    expect(
      JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body),
    ).toMatchObject({
      budget: '',
      message: 'ご用件：' + beer + '\n話題：当日のノリで',
    })
  })
})

describe('Japanese chat timing', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    window.matchMedia = jest.fn().mockReturnValue({ matches: false })
  })
  const advance = (ms: number) =>
    act(() => {
      jest.advanceTimersByTime(ms)
    })
  it('shows only the selected answer immediately and waits before each reply', () => {
    render(<ContactForm lang="ja" />, {})
    const beer = 'とりあえず飲みに行きたい'
    const button = screen.getByRole('button', { name: beer })
    fireEvent.click(button)
    fireEvent.click(button)
    expect(screen.getAllByText(beer)).toHaveLength(1)
    advance(299)
    expect(screen.getByText('入力中')).toBeTruthy()
    expect(screen.queryByRole('group')).toBeNull()
    advance(1)
    choose('当日のノリで')
    expect(screen.queryByRole('textbox')).toBeNull()
    advance(300)
    expect(screen.getByText('送信内容の確認')).toBeTruthy()
    fill()
    advance(1000)
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('cancels pending replies on back and unmount', () => {
    const view = render(<ContactForm lang="ja" />, {})
    choose('アプリを作りたい')
    advance(200)
    choose('戻る')
    choose('ちょっと覗きにきただけ')
    advance(100)
    expect(screen.getByText('入力中')).toBeTruthy()
    view.unmount()
    expect(jest.getTimerCount()).toBe(0)
  })
})
