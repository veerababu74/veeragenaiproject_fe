import { useEffect } from 'react'
import { Download, ExternalLink, X } from 'lucide-react'

export default function ResumeModal({ open, onClose, viewUrl, downloadUrl, name }) {
  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const src = viewUrl || downloadUrl

  return (
    <div className="resume-modal" role="dialog" aria-modal="true" aria-label={`${name || 'My'} resume`} onClick={onClose}>
      <div className="resume-modal-panel" onClick={(event) => event.stopPropagation()}>
        <header className="resume-modal-head">
          <div>
            <small>RESUME</small>
            <strong>{name || 'Resume'}</strong>
          </div>
          <div className="resume-modal-actions">
            {downloadUrl && (
              <a href={downloadUrl} target="_blank" rel="noreferrer">
                <Download size={15} /> Download
              </a>
            )}
            <a href={src} target="_blank" rel="noreferrer">
              <ExternalLink size={15} /> Open in new tab
            </a>
            <button type="button" onClick={onClose} aria-label="Close resume">
              <X size={18} />
            </button>
          </div>
        </header>
        <iframe title="Resume preview" src={src} className="resume-modal-frame" />
        <p className="resume-modal-note">
          Preview not showing? Some browsers block embedded previews. Use <strong>Open in new tab</strong> instead.
        </p>
      </div>
    </div>
  )
}
