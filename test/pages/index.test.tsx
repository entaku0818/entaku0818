import React from 'react'
import { fireEvent, render, within } from '../testUtils'
import { Home } from '../../pages/index'
import { featuredApps, profileJa } from '../../content/profile'
import labels from '../../content/labels'

describe('Home page', () => {
  it('offers the two Japanese demos without preloading them', () => {
    const { container } = render(<Home />, {})
    const videos = container.querySelectorAll(
      'dialog video[preload="none"][controls][playsinline]',
    )
    expect(Array.from(videos, (video) => video.getAttribute('src'))).toEqual([
      '/apps/simple-recorder-ja.mp4',
      '/apps/clipkit-ja.mp4',
    ])
    expect(
      container.querySelector('[src*="git-wrapped"], [href*="git-wrapped"]'),
    ).toBeNull()
  })

  it('matches snapshot', () => {
    const { asFragment } = render(<Home />, {})
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders the profile name', () => {
    const { getByText } = render(<Home />, {})
    expect(getByText('entaku', { selector: 'p' })).toBeTruthy()
    expect(
      getByText('entaku', { selector: '#contact div' })
        .querySelector('img')
        ?.getAttribute('src'),
    ).toBe('/entaku.png')
  })

  it('leads with the headline and the stack', () => {
    const { getByRole, getByText } = render(<Home />, {})
    expect(getByRole('heading', { level: 1 }).textContent).toBe(
      labels.ja.hero.headline,
    )
    expect(getByText(labels.ja.hero.stack)).toBeTruthy()
  })

  it('points the hero call to action at the apps', () => {
    const { getAllByRole } = render(<Home />, {})
    const cta = getAllByRole('link', {
      name: new RegExp(labels.ja.hero.secondaryCta),
    })
    expect(cta.length).toBeGreaterThan(0)
    expect(cta.every((link) => link.getAttribute('href') === '#apps')).toBe(
      true,
    )
  })

  it('shows the verified lifetime lower bound without the removed cards', () => {
    const { container, getByText } = render(<Home />, {})
    const [downloadStat] = labels.ja.hero.stats()

    expect(container.querySelectorAll('section[data-app]')).toHaveLength(3)
    expect(downloadStat.value).toBe(4)
    expect(getByText('万DL以上')).toBeTruthy()
    expect(getByText(downloadStat.label)).toBeTruthy()
    expect(container.textContent).not.toContain('ソフトウェア開発歴')
    expect(container.textContent).not.toContain('Android除外')
  })

  it('shows every personal app with its name as a heading, in data order', () => {
    const { container } = render(<Home />, {})
    const headings = within(container.querySelector('#apps'))
      .queryAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)

    expect(headings).toEqual(featuredApps(profileJa).map((app) => app.name))
    expect(headings.indexOf('ClipKit - コピー履歴・クリップボード')).toBe(1)
  })

  it('links each released app to its store page', () => {
    const { getAllByRole } = render(<Home />, {})
    const storeLinks = getAllByRole('link', { name: /App Store|Google Play/ })
      .map((link) => link.getAttribute('href'))
      .filter(
        (href) =>
          href?.includes('apps.apple.com') || href?.includes('play.google.com'),
      )

    expect(storeLinks).toHaveLength(
      featuredApps(profileJa).flatMap((app) => app.links).length,
    )
    expect(storeLinks).toContain('https://apps.apple.com/jp/app/id6759832862')
  })

  it('gives each featured app its own full-width section, in data order', () => {
    const { container } = render(<Home />, {})
    const sections = Array.from(container.querySelectorAll('section[data-app]'))

    expect(sections.map((section) => section.getAttribute('data-app'))).toEqual(
      featuredApps(profileJa).map((app) => app.name),
    )
  })

  it('keeps the apps that are only in the README off the site', () => {
    const { container } = render(<Home />, {})
    const onSite = Array.from(container.querySelectorAll('[data-app]')).map(
      (section) => section.getAttribute('data-app'),
    )
    const readmeOnly = profileJa.personalApps.filter((app) => !app.featured)

    // README には6本、サイトには3本
    expect(profileJa.personalApps).toHaveLength(6)
    expect(readmeOnly).toHaveLength(3)
    for (const app of readmeOnly) {
      expect(onSite).not.toContain(app.name)
      // サイトに出さないものはスクショも持たない（消した画像を参照しない）
      expect(app.screenshot).toBeUndefined()
    }
  })

  it('alternates which side the device mock sits on', () => {
    const { container } = render(<Home />, {})
    const sections = Array.from(container.querySelectorAll('section[data-app]'))

    // 奇数番のセクションだけ端末を右に寄せる（lg:order-2 が付く）
    const deviceOnRight = sections.map((section) =>
      Boolean(section.querySelector('.lg\\:order-2')),
    )
    expect(deviceOnRight).toEqual([false, true, false])
  })

  it('shows a real screenshot inside the device mock for released apps', () => {
    const { container } = render(<Home />, {})
    const clipkit = container.querySelector(
      '[data-app="ClipKit - コピー履歴・クリップボード"]',
    )
    const image = clipkit?.querySelector('img')

    expect(image).toBeTruthy()
    expect(image?.getAttribute('src')).toContain('clipkit')
    expect(image?.getAttribute('alt')).toContain('ClipKit')
  })

  it('shows a real screenshot in every device mock', () => {
    const { container } = render(<Home />, {})
    const shown = container.querySelectorAll('[data-app]')

    // 載せるアプリは必ずスクショを持つ（プレースホルダは出番なし）
    expect(container.querySelectorAll('[data-app] img')).toHaveLength(
      shown.length,
    )
  })

  it('folds the long-form history into collapsed sections', () => {
    const { container, getByText } = render(<Home />, {})
    const summaries = Array.from(container.querySelectorAll('details summary'))

    expect(summaries.map((summary) => summary.textContent)).toEqual(
      expect.arrayContaining([
        expect.stringContaining(labels.ja.experience),
        expect.stringContaining(labels.ja.talks),
        expect.stringContaining(labels.ja.communities),
      ]),
    )
    // details は既定で閉じている＝畳まれた状態で描画される
    expect(container.querySelectorAll('details[open]')).toHaveLength(0)
    expect(getByText(labels.ja.more.title)).toBeTruthy()
  })

  it('renders the contact form', async () => {
    const { findByLabelText, findByRole, getByRole } = render(<Home />, {})
    fireEvent.click(getByRole('button', { name: 'とりあえず飲みに行きたい' }))
    fireEvent.click(await findByRole('button', { name: '当日のノリで' }))
    expect(
      await findByLabelText(new RegExp(labels.ja.contact.name)),
    ).toBeTruthy()
    expect(
      await findByLabelText(new RegExp(labels.ja.contact.email)),
    ).toBeTruthy()
    expect(
      getByRole('button', { name: new RegExp(labels.ja.contact.submit) }),
    ).toBeTruthy()
  })

  it('keeps every #contact link pointing at a section that exists', () => {
    const { container } = render(<Home />, {})
    const anchors = container.querySelectorAll('a[href="#contact"]')

    expect(anchors.length).toBeGreaterThan(0)
    expect(container.querySelector('#contact')).toBeTruthy()
  })
})
