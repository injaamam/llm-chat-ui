import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const plugins = [remarkGfm] // adds tables, task lists and strikethrough

function Message({ message, busy }) {
  if (message.role === 'user') {
    return <div className="user-message">{message.content}</div>
  }

  const thinkingNow = busy && !message.content

  return (
    <div className="reply">
      {message.thinking ? (
        <details className="thoughts">
          <summary className={thinkingNow ? 'pulse' : ''}>
            {thinkingNow ? 'Thinking…' : 'Thoughts'}
          </summary>
          <p>{message.thinking}</p>
        </details>
      ) : (
        thinkingNow && <p className="waiting pulse">Thinking…</p>
      )}
      <Markdown remarkPlugins={plugins}>{message.content}</Markdown>
    </div>
  )
}

export default Message
