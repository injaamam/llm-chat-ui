// The logo with its rings lighting up one after another, like a pulsar signal.
function ThinkingLogo() {
  return (
    <svg className="thinking-logo" viewBox="0 0 32 32" aria-hidden="true">
      <circle className="signal" cx="16" cy="16" r="3.2" />
      <path className="signal" d="M16 8.5a7.5 7.5 0 0 1 0 15" />
      <path className="signal" d="M16 3.5a12.5 12.5 0 0 1 0 25" />
      <path opacity="0.35" d="M16 28.5a12.5 12.5 0 0 1 0-25" />
    </svg>
  )
}

export default ThinkingLogo
