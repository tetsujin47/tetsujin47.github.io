import { fireEvent, render, screen, within } from '@testing-library/react'
import LandingPage from './LandingPage'

describe('LandingPage', () => {
  test('トップと3機能の画面は現行素材を表示し、各章に移動できる', () => {
    render(<LandingPage />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '麻雀の点数計算',
    )
    expect(
      screen.getByRole('heading', { name: 'スマート雀の3つの機能' }),
    ).toBeVisible()
    for (const title of [
      '点数計算',
      '卓上スコア',
      '対局ノート',
      '料金プラン',
      'よくある質問',
    ]) {
      expect(screen.getByRole('heading', { name: title })).toBeVisible()
    }
    const nav = screen.getByRole('navigation', { name: 'メインナビゲーション' })
    for (const [name, heading] of [
      ['主な機能', 'スマート雀の3つの機能'],
      ['使い方', 'カメラで点数計算する3ステップ'],
      ['料金プラン', '料金プラン'],
      ['よくある質問', 'よくある質問'],
    ]) {
      const section = screen.getByRole('region', { name: heading })
      expect(within(nav).getByRole('link', { name })).toHaveAttribute(
        'href',
        '#' + section.id,
      )
    }
    for (const image of screen.getAllByRole('img')) {
      expect(image.getAttribute('src')).toMatch(/^\/images\//)
    }
  })

  test('カメラの3ステップはボタンと前後の矢印で切り替えられる', () => {
    render(<LandingPage />)
    const steps = screen.getAllByRole('button', { name: /STEP [123]/ })
    expect(steps).toHaveLength(3)
    expect(steps[0]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByAltText(/赤い撮影ボタン/)).toBeVisible()
    fireEvent.click(steps[1])
    expect(steps[1]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByAltText(/和了牌を一番右/)).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '次のステップへ' }))
    expect(steps[2]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/2飜40符、3,900点/)).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '次のステップへ' }))
    expect(steps[0]).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: '前のステップへ' }))
    expect(steps[2]).toHaveAttribute('aria-pressed', 'true')
  })

  test('スクリーンショットを拡大して閉じられる', async () => {
    render(<LandingPage />)
    fireEvent.click(
      screen.getByRole('button', { name: '卓上スコアの画面を拡大' }),
    )
    const dialog = await screen.findByRole('dialog', { name: '卓上スコア' })
    expect(within(dialog).getByRole('img')).toHaveAttribute(
      'src',
      '/images/table.jpg',
    )
    fireEvent.click(within(dialog).getByRole('button', { name: 'さらに拡大' }))
    fireEvent.click(within(dialog).getByRole('button', { name: '全体を表示' }))
    fireEvent.click(within(dialog).getByRole('button', { name: '閉じる' }))
    expect(await screen.findByRole('heading', { level: 1 })).toBeVisible()
  })

  test('料金プランから購入の復元方法を開ける', () => {
    render(<LandingPage />)
    fireEvent.click(
      screen.getByRole('link', { name: '登録・復元の方法を見る' }),
    )
    expect(screen.getByText(/「購入を復元する」をお試し/)).toBeVisible()
    fireEvent.click(screen.getByText(/チー・ポン・カンの設定方法/))
    expect(screen.getByText(/喰い下がりは自動で計算/)).toBeVisible()
  })

  test('Android版の公開予告はリンクにせず、テスト状況とiOSのサポート対象を案内する', () => {
    render(<LandingPage />)
    const preview = screen.getByText('Android版')
    expect(preview).toBeVisible()
    expect(within(preview).getByText('Coming Soon')).toBeVisible()
    expect(preview.closest('a,button')).toBeNull()
    expect(screen.getByText('基本無料・iOS 26以降')).toBeVisible()
    fireEvent.click(screen.getByText('Android版はいつ使えますか？'))
    expect(screen.getByText(/参加者限定でテスト中/)).toBeVisible()
  })

  test('配布先・問い合わせ・規約のリンクを維持する', () => {
    render(<LandingPage />)
    const links = screen.getAllByRole('link', { name: /App Store/ })
    expect(links.length).toBeGreaterThanOrEqual(2)
    for (const link of links)
      expect(link.getAttribute('href')).toMatch(
        /^https:\/\/apps\.apple\.com\/jp\/app\/id1621669217\?pt=119457422&ct=smart-mahjong-web-(header|menu|hero|pricing|footer)&mt=8$/,
      )
    for (const [name, url] of [
      ['お問い合わせ', 'docs.google.com/forms/d/e/'],
      ['利用規約', 'terms_and_conditions.html'],
      ['プライバシーポリシー', 'privacy_policy.html'],
    ]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute(
        'href',
        expect.stringContaining(url),
      )
    }
  })
})
