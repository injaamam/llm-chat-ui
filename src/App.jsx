import { useState } from 'react'
import { streamChat } from './chat.js'

function App() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [thinking, setThinking] = useState('')

  async function sendMessage() {
    const history = [...messages, { role: 'user', content: input }]
    let answer = ''

    setMessages(history)
    setInput('')
    setThinking('')

    await streamChat(history, (part) => {
      if (part.thinking) setThinking((old) => old + part.thinking)
      if (part.content) {
        answer += part.content
        setMessages([...history, { role: 'assistant', content: answer }])
      }
    })
  }

  return (
    <>
      <h1>LLM Chat</h1>
      {messages.map((message, index) => (
        <p key={index}>
          {message.role}: {message.content}
        </p>
      ))}
      <p>Thinking: {thinking}</p>
      <input
        type="text"
        placeholder="Type a message"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
      <button type="button" onClick={sendMessage}>Send</button>
    </>
  )
}

export default App
