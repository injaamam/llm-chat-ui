import { useLayoutEffect, useRef } from 'react'

function Composer({ value, busy, onChange, onSend, onStop }) {
  const textarea = useRef(null)

  // Grow the box with its text. CSS max-height sets the limit.
  useLayoutEffect(() => {
    textarea.current.style.height = 'auto'
    textarea.current.style.height = `${textarea.current.scrollHeight}px`
  }, [value])

  function handleKeyDown(event) {
    // Enter sends, Shift+Enter adds a new line.
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      onSend()
    }
  }

  return (
    <form
      className="composer"
      onSubmit={(event) => {
        event.preventDefault() // stop the form from reloading the page
        onSend()
      }}
    >
      <textarea
        ref={textarea}
        rows={1}
        autoFocus
        aria-label="Message SpaceAI"
        placeholder="Message SpaceAI"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      {busy ? (
        <button key="stop" type="button" className="send" aria-label="Stop" onClick={onStop}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
          </svg>
        </button>
      ) : (
        <button key="send" type="submit" className="send" aria-label="Send" disabled={!value.trim()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      )}
    </form>
  )
}

export default Composer
