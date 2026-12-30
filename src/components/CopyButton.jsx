import { useState } from 'react'

const labels = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }

function CopyButton({ getText }) {
  const [status, setStatus] = useState('idle')

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(getText())
      setStatus('copied')
    } catch {
      setStatus('failed') // the browser blocked access to the clipboard
    }
    setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <button
      type="button"
      className="copy-button"
      aria-label={labels[status]}
      title={labels[status]}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {status === 'idle' && (
          <>
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h8a1 1 0 0 1 1 1" />
          </>
        )}
        {status === 'copied' && <path d="M5 12.5l4.5 4.5L19 7.5" />}
        {status === 'failed' && <path d="M6 6l12 12M18 6L6 18" />}
      </svg>
    </button>
  )
}

export default CopyButton
