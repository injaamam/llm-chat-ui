import { useRef, useState } from 'react'
import { streamChat } from './chat.js'

function App() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [thinking, setThinking] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const controller = useRef(null)

  async function sendMessage(event) {
    event.preventDefault() // stop the form from reloading the page
    if (busy || !input.trim()) return

    const history = [...messages, { role: 'user', content: input }]
    let answer = ''

    setMessages(history)
    setInput('')
    setThinking('')
    setError('')
    setBusy(true)
    controller.current = new AbortController()

    try {
      await streamChat(
        history,
        (part) => {
          if (part.thinking) setThinking((old) => old + part.thinking)
          if (part.content) {
            answer += part.content
            setMessages([...history, { role: 'assistant', content: answer }])
          }
        },
        controller.current.signal,
      )
      if (!answer) setError('The model gave no answer. Please try again.')
    } catch (err) {
      if (err.name === 'AbortError') {
        // The user clicked Stop, so this is not an error.
      } else if (err instanceof TypeError) {
        setError('Cannot reach Ollama. Is "ollama serve" running?')
      } else {
        setError(err.message)
      }
    }

    if (!answer) {
      // No answer came, so put the message back in the box to send again.
      setMessages(messages)
      setInput((current) => current || input)
    }
    setBusy(false)
  }

  const waiting = busy && messages.at(-1)?.role === 'user'

  return (
    <>
      <h1>LLM Chat</h1>
      {messages.map((message, index) => (
        <p key={index}>
          {message.role}: {message.content}
        </p>
      ))}
      {waiting && <p>Thinking...</p>}
      {thinking && <p>Thoughts: {thinking}</p>}
      {error && <p role="alert" style={{ color: 'red' }}>Error: {error}</p>}
      <form onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Type a message"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button type="submit" disabled={busy || !input.trim()}>Send</button>
        <button
          type="button"
          disabled={!busy}
          onClick={() => controller.current.abort()}
        >
          Stop
        </button>
      </form>
    </>
  )
}

export default App
