import { helpBase, images, sections, storeLink } from '../site'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-row">
          <a className="brand" href="#welcome">
            <img src={images + 'icon-180.png'} alt="" width="40" height="40" />
            スマート雀
          </a>
          <nav aria-label="フッターナビゲーション">
            {sections.map(({ id, title }) => (
              <a href={'#' + id} key={id}>
                {title}
              </a>
            ))}
            <a href={storeLink('footer')} target="_blank" rel="noopener noreferrer">
              App Store
            </a>
          </nav>
        </div>
        <div className="footer-row legal">
          <div>
            <a
              href={helpBase + 'terms_and_conditions.html'}
              target="_blank"
              rel="noopener noreferrer"
            >
              利用規約
            </a>
            <a
              href={helpBase + 'privacy_policy.html'}
              target="_blank"
              rel="noopener noreferrer"
            >
              プライバシーポリシー
            </a>
          </div>
          <small>
            © {new Date().getFullYear()} furuya shodai and kimura kazuya
          </small>
        </div>
      </div>
    </footer>
  )
}
