import { useState } from 'react'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import MenuRounded from '@mui/icons-material/MenuRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import ArrowOutward from '@mui/icons-material/ArrowOutward'
import { images, sections, storeLink } from '../site'

export default function AppAppBar() {
  const [open, setOpen] = useState(false)
  const links = sections.map(({ id, title }) => (
    <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
      {title}
    </a>
  ))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a
          className="brand"
          href="#welcome"
          aria-label="スマート雀 トップへ戻る"
        >
          <img src={images + 'icon-180.png'} alt="" width="44" height="44" />
          スマート雀
        </a>
        <nav aria-label="メインナビゲーション">{links}</nav>
        <a
          className="download"
          href={storeLink('header')}
          target="_blank"
          rel="noopener noreferrer"
        >
          App Storeで入手 <ArrowOutward fontSize="small" />
        </a>
        <IconButton
          className="menu-button"
          aria-label="メニューを開く"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <MenuRounded />
        </IconButton>
      </div>
      <Drawer open={open} anchor="right" onClose={() => setOpen(false)}>
        <nav className="mobile-nav" aria-label="モバイルメニュー">
          <IconButton
            aria-label="メニューを閉じる"
            onClick={() => setOpen(false)}
          >
            <CloseRounded />
          </IconButton>
          {links}
          <a href={storeLink('menu')} target="_blank" rel="noopener noreferrer">
            App Storeで入手 <ArrowOutward fontSize="small" />
          </a>
        </nav>
      </Drawer>
    </header>
  )
}
