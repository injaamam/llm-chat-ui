import { useState } from 'react'
import { streamChat } from './chat.js'

function App() {
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState('')
  const [reply, setReply] = useState('')

  async function sendMessage() {
    setThinking('')
    setReply('')

    await streamChat(input, (part) => {
      if (part.thinking) setThinking((old) => old + part.thinking)
      if (part.content) setReply((old) => old + part.content)
    })
  }

  return (
    <>
      <h1>LLM Chat</h1>
      <input
        type="text"
        placeholder="Type a message"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
      <button type="button" onClick={sendMessage}>Send</button>
      <p>Thinking: {thinking}</p>
      <p>Answer: {reply}</p>
    </>
  )
}

export default App
