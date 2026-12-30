import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import CodeBlock from './CodeBlock.jsx'
import CopyButton from './CopyButton.jsx'
import ThinkingLogo from './ThinkingLogo.jsx'

const plugins = [remarkGfm] // adds tables, task lists and strikethrough
const components = { pre: CodeBlock } // code boxes with a copy button

function Message({ message, busy }) {
  if (message.role === 'user') {
    return <div className="user-message">{message.content}</div>
  }

  const thinkingNow = busy && !message.content
  const thinkingLabel = (
    <>
      <ThinkingLogo />
      Thinking…
    </>
  )

  return (
    <div className="reply">
      {message.thinking ? (
        <details className="thoughts">
          <summary>
            {thinkingNow ? thinkingLabel : 'Thoughts'}
            <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </summary>
          <p>{message.thinking}</p>
        </details>
      ) : (
        thinkingNow && <div className="waiting">{thinkingLabel}</div>
      )}
      <Markdown remarkPlugins={plugins} components={components}>
        {message.content}
      </Markdown>
      {!busy && message.content && <CopyButton getText={() => message.content} />}
    </div>
  )
}

export default Message
