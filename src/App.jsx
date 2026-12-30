import { useState } from 'react'
import { API_URL, MODEL } from './config.js'

function App() {
  const [input, setInput] = useState('')
  const [reply, setReply] = useState('')

  async function sendMessage() {
    setReply('Waiting for reply...')

    const response = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({
        model: MODEL,
        stream: false,
        messages: [
          { role: 'system', content: 'Answer in short.' },
          { role: 'user', content: input },
        ],
      }),
    })

    const data = await response.json()
    setReply(data.message.content)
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
      <p>{reply}</p>
    </>
  )
}

export default App
