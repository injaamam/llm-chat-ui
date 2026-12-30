import { API_URL, MODEL } from './config.js'

// Sends one message and calls onPart for every piece of the reply.
export async function streamChat(text, onPart) {
  const response = await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({
      model: MODEL,
      stream: true,
      messages: [
        { role: 'system', content: 'Answer in short.' },
        { role: 'user', content: text },
      ],
    }),
  })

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
      if (line) onPart(JSON.parse(line).message)
    }
  }
}
