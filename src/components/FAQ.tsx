import AddRounded from '@mui/icons-material/AddRounded'
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded'
import { supportUrl } from '../site'

const questions = [
  {
    question: 'Android版はいつ使えますか？',
    answer:
      'Android版は現在、参加者限定でテスト中です。一般公開後、このページからGoogle Playのダウンロード画面をご案内します。',
  },
  {
    question: 'iPhoneのサポート対象はどのバージョンですか？',
    answer: 'iOS 26以降をサポートしています。',
  },
  {
    question: '牌は横一列に並べても読み取れますか？',
    answer:
      'はい。撮影画面で「横一列」を選び、和了牌を右端に置きます。牌をすべて同じ向きにそろえ、影や光の反射を避けて真上から撮影してください。',
  },
  {
    question: 'チー・ポン・カンの設定方法が分かりません。',
    answer:
      '鳴いた牌も含めて手牌を入力し、該当する牌をタップして鳴き方を選びます。チーは組み合わせの中で一番小さい牌を選んでください。喰い下がりは自動で計算します。',
  },
  {
    question: '卓上スコアと対局ノートはどう使い分けますか？',
    answer:
      '対局中の持ち点やリーチの確認には「卓上スコア」、半荘ごとの記録や成績の集計には「対局ノート」を使います。ホーム画面からそれぞれを開き、「使い方」を選ぶと練習や解説動画を確認できます。',
  },
  {
    id: 'subscription',
    question: 'プレミアムの登録や購入の復元はどこからできますか？',
    answer:
      'ホーム画面右上のメニューから「プレミアム」の欄を開きます。契約中なのに広告が表示される場合は、購入時と同じApple Accountで「購入を復元する」をお試しください。',
  },
  {
    question: 'サブスクリプションの解約方法を教えてください。',
    answer: (
      <>
        iPhoneの「設定」で自分の名前をタップし、「サブスクリプション」から「スマート雀」を選んで解約します。詳しくは
        <a
          href="https://support.apple.com/ja-jp/118428"
          target="_blank"
          rel="noopener noreferrer"
        >
          Appleのサポート
        </a>
        をご覧ください。
      </>
    ),
  },
]

export default function FAQ() {
  return (
    <section className="section questions" id="faq" aria-labelledby="faq-title">
      <div className="wrap narrow">
        <div className="section-title">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">よくある質問</h2>
        </div>
        {questions.map(({ question, answer, id }) => (
          <details key={question} id={id}>
            <summary>
              {question}
              <AddRounded />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
        <a
          href={supportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contact"
        >
          <MailOutlineRounded />
          お問い合わせ
        </a>
      </div>
    </section>
  )
}
