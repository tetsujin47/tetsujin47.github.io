import { useId, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import CloseRounded from '@mui/icons-material/CloseRounded'
import ZoomInRounded from '@mui/icons-material/ZoomInRounded'
import ZoomOutRounded from '@mui/icons-material/ZoomOutRounded'
import { images } from '../site'

type Props = {
  file: string
  alt: string
  title: string
  hero?: boolean
}

export default function ScreenPreview({
  file,
  alt,
  title,
  hero = false,
}: Props) {
  const titleId = useId()
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(false)
  const close = () => {
    setOpen(false)
    setZoom(false)
  }
  return (
    <>
      <button
        type="button"
        className={hero ? 'handset' : 'screen-preview'}
        aria-label={title + 'の画面を拡大'}
        onClick={() => setOpen(true)}
      >
        <img src={images + file} alt={alt} loading={hero ? 'eager' : 'lazy'} />
        {!hero && (
          <span className="zoom">
            <ZoomInRounded fontSize="small" />
          </span>
        )}
      </button>
      <Dialog
        aria-labelledby={titleId}
        open={open}
        onClose={close}
        maxWidth={false}
        PaperProps={{ className: 'screen-dialog' }}
      >
        <div className="preview-bar">
          <strong id={titleId}>{title}</strong>
          <IconButton
            aria-label={zoom ? '全体を表示' : 'さらに拡大'}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOutRounded /> : <ZoomInRounded />}
          </IconButton>
          <IconButton aria-label="閉じる" onClick={close}>
            <CloseRounded />
          </IconButton>
        </div>
        <div
          className={zoom ? 'preview-pane zoomed' : 'preview-pane'}
          tabIndex={zoom ? 0 : undefined}
        >
          <img src={images + file} alt={alt} />
        </div>
      </Dialog>
    </>
  )
}
