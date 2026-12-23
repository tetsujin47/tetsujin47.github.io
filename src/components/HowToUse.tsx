import { useState } from 'react'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import IconButton from '@mui/material/IconButton'
import ScreenPreview from './ScreenPreview'

const steps = [
  {
    title: '「撮影」をタップ',
    file: 'calculator.webp',
    alt: 'ホーム画面右下の赤い撮影ボタンと左下の手入力ボタン',
    text: '手牌が空の状態で、右下の赤い「撮影」をタップします。カメラを使わないときは、左下の「手入力」から牌を選べます。',
  },
  {
    title: '和了牌を右端に並べる',
    file: 'guide.webp',
    alt: '14枚の牌を横一列に並べ、和了牌を一番右に置く撮影ガイド',
    text: '「横一列」を選び、牌の向きをそろえて真上から枠に収めます。複数の段に並べる場合は「2〜3段」に切り替え、和了牌を一番下の段の右端に置きます。',
  },
  {
    title: '条件を選んで点数を確認',
    file: 'score.webp',
    alt: '場風・自風・ロンなどを設定し、点数と役を確認する画面',
    text: '場風・自風やロン・ツモ、リーチを設定します。画面の例では親のロンで、リーチと役牌の中がついて2飜40符、3,900点です。',
  },
]

export default function HowToUse() {
  const [active, setActive] = useState(0)
  const step = steps[active]
  return (
    <section
      id="howtouse"
      className="section how"
      aria-labelledby="howtouse-title"
    >
      <div className="wrap">
        <div className="section-title">
          <p className="eyebrow">HOW TO USE</p>
          <h2 id="howtouse-title">カメラで点数計算する3ステップ</h2>
        </div>
        <div className="walkthrough">
          <div
            className="step-list"
            role="group"
            aria-label="使い方のステップ一覧"
          >
            {steps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-pressed={active === i}
                aria-controls="step-screen"
                onClick={() => setActive(i)}
              >
                <span>STEP {i + 1}</span>
                <strong>{s.title}</strong>
              </button>
            ))}
          </div>
          <div className="step-body" id="step-screen">
            <ScreenPreview
              key={step.file}
              file={step.file}
              title={step.title}
              alt={step.alt}
            />
            <div className="step-caption">
              <div aria-live="polite" aria-atomic="true">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <div className="step-controls">
                <IconButton
                  aria-label="前のステップへ"
                  onClick={() =>
                    setActive((active + steps.length - 1) % steps.length)
                  }
                >
                  <ArrowBackRounded />
                </IconButton>
                <IconButton
                  aria-label="次のステップへ"
                  onClick={() => setActive((active + 1) % steps.length)}
                >
                  <ArrowForwardRounded />
                </IconButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
