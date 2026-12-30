import { useRef } from 'react'
import CopyButton from './CopyButton.jsx'

function CodeBlock({ children }) {
  const pre = useRef(null)

  return (
    <div className="code-block">
      <pre ref={pre}>{children}</pre>
      <CopyButton getText={() => pre.current.textContent.trimEnd()} />
    </div>
  )
}

export default CodeBlock
