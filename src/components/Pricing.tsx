import CheckRounded from '@mui/icons-material/CheckRounded'
import { storeLink } from '../site'

export default function Pricing() {
  return (
    <section className="section" id="pricing" aria-labelledby="pricing-title">
      <div className="wrap narrow">
        <div className="section-title">
          <p className="eyebrow">PRICING</p>
          <h2 id="pricing-title">料金プラン</h2>
        </div>
        <div className="plans">
          <article>
            <h3>スタンダード</h3>
            <p className="price">
              0<span>円</span>
            </p>
            <ul>
              <li>
                <CheckRounded />
                カメラと手入力での点数計算
              </li>
              <li>
                <CheckRounded />
                卓上スコアと対局ノート
              </li>
              <li>
                <CheckRounded />
                三麻・四麻に対応
              </li>
            </ul>
            <a href={storeLink('pricing')} target="_blank" rel="noopener noreferrer">
              App Storeで無料ダウンロード
            </a>
          </article>
          <article>
            <h3>プレミアム</h3>
            <p className="price">
              100<span>円 / 月（税込）</span>
            </p>
            <ul>
              <li>
                <CheckRounded />
                スタンダードの全機能
              </li>
              <li>
                <CheckRounded />
                バナー広告と全画面広告を非表示
              </li>
              <li>
                <CheckRounded />
                アプリのメニューから登録
              </li>
            </ul>
            <a
              href="#subscription"
              onClick={() => {
                const details = document.getElementById('subscription')
                if (details instanceof HTMLDetailsElement) details.open = true
              }}
            >
              登録・復元の方法を見る
            </a>
          </article>
        </div>
        <p className="price-detail">
          日本のApp
          Storeでの料金です。プレミアムは月ごとの自動更新です。ご購入前にアプリ内の価格と無料体験の適用条件をご確認ください。
        </p>
      </div>
    </section>
  )
}
