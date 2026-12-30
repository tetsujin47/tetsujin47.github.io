import AndroidRounded from '@mui/icons-material/AndroidRounded'
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded'
import { images, storeLink } from '../site'
import ScreenPreview from './ScreenPreview'

export default function Welcome() {
  return (
    <section id="welcome" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="eyebrow">三麻・四麻対応の麻雀アプリ</p>
          <h1>
            麻雀の点数計算、
            <br />
            <em>スマホひとつで。</em>
          </h1>
          <p className="intro">
            カメラで手牌を読み取り、役も符もひと目で。
            <br />
            対局中の持ち点管理から、半荘ごとの記録まで。
          </p>
          <div className="hero-actions">
            <a
              href={storeLink('hero')}
              target="_blank"
              rel="noopener noreferrer"
              className="badge"
            >
              <img
                width="163"
                height="60"
                src={images + 'app-store-ja.svg'}
                alt="App Storeからダウンロード"
              />
            </a>
            <p className="android-preview">
              <AndroidRounded aria-hidden="true" />
              <span>
                Android版
                <strong lang="en">Coming Soon</strong>
              </span>
            </p>
            <p className="availability">基本無料・iOS 26以降</p>
            <a href="#howtouse" className="guide-link">
              使い方を見る <KeyboardArrowDownRounded />
            </a>
          </div>
        </div>
        <div className="showpiece">
          <span className="halo" aria-hidden="true" />
          <img alt="" src={images + 'pin.png'} className="tile pin" />
          <img alt="" src={images + 'hatsu.png'} className="tile hatsu" />
          <ScreenPreview
            hero
            file="score.webp"
            title="点数計算"
            alt="スマート雀で手牌の点数と成立した役を確認する画面"
          />
          <img alt="" src={images + 'chun.png'} className="tile chun" />
        </div>
      </div>
    </section>
  )
}
