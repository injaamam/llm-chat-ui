import { API_URL, MODEL } from '../config.js'

// Sends the whole chat history and calls onPart for every piece of the reply.
// signal lets the Stop button cancel the request.
export async function streamChat(history, onPart, signal) {
  const response = await fetch(API_URL, {
    method: 'POST',
    signal,
    body: JSON.stringify({
      model: MODEL,
      stream: true,
      messages: [
        { role: 'system', content: 'Answer in short.' },
        ...history.map(({ role, content }) => ({ role, content })),
      ],
    }),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.error || `Ollama error ${response.status}`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() // the last line may be incomplete, keep it for later

    for (const line of lines) {
      if (!line) continue
      const data = JSON.parse(line)
      if (data.error) throw new Error(data.error)
      onPart(data.message)
    }
  }
}
