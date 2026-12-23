import PhotoCameraOutlined from '@mui/icons-material/PhotoCameraOutlined'
import GridViewRounded from '@mui/icons-material/GridViewRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import ScreenPreview from './ScreenPreview'

const features = [
  {
    title: '点数計算',
    icon: PhotoCameraOutlined,
    text: '手牌をカメラで読み取るか、牌をタップして入力。ロン・ツモやリーチを選ぶと、点数や役の内訳を確認できます。',
    file: 'manual.webp',
    alt: '牌をタップして手牌を入力する画面',
  },
  {
    title: '卓上スコア',
    icon: GridViewRounded,
    text: 'スマホを卓の真ん中に置けば、どの席からも持ち点と自風が見えます。リーチや和了を入力すると、点数の移動も自動です。',
    file: 'table.jpg',
    alt: '東南西北それぞれの席に向けて持ち点を表示し、リーチを赤で示した卓上スコア',
  },
  {
    title: '対局ノート',
    icon: MenuBookRounded,
    text: '半荘ごとの結果を残して、メンバー別の成績を集計。卓上スコアで打った対局は、終了時にそのまま記録できます。',
    file: 'notebook.webp',
    alt: '対局ノートに四麻の半荘ごとのポイントと累計を記録した例',
  },
]

export default function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-title">
          <p className="eyebrow">FEATURES</p>
          <h2 id="features-title">スマート雀の3つの機能</h2>
        </div>
        <div className="feature-list">
          {features.map(({ title, icon: Icon, text, file, alt }) => (
            <article key={title}>
              <ScreenPreview file={file} alt={alt} title={title} />
              <h3>
                <Icon />
                {title}
              </h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
