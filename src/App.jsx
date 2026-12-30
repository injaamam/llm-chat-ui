import { useEffect, useRef, useState } from 'react'
import { streamChat } from './api/chat.js'
import Sidebar from './components/Sidebar.jsx'
import Message from './components/Message.jsx'
import Composer from './components/Composer.jsx'

let nextId = 1

function createChat() {
  return { id: nextId++, title: '', messages: [], input: '', busy: false, error: '' }
}

function App() {
  // All chats live only in memory, so refreshing the page clears them.
  const [chats, setChats] = useState(() => [createChat()])
  const [activeId, setActiveId] = useState(chats[0].id)
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768)
  const controllers = useRef({}) // one per running reply, used by Stop
  const scrollArea = useRef(null)
  const followReply = useRef(true) // false while the user reads older messages

  const chat = chats.find((item) => item.id === activeId)
  const isEmpty = chat.messages.length === 0

  useEffect(() => {
    if (followReply.current) {
      scrollArea.current.scrollTop = scrollArea.current.scrollHeight
    }
  }, [chat.messages, chat.error])

  function updateChat(id, changes) {
    setChats((old) =>
      old.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    )
  }

  function openChat(id) {
    followReply.current = true
    setActiveId(id)
    if (window.innerWidth <= 768) setSidebarOpen(false)
  }

  function newChat() {
    // Reuse the unused chat if there is one, instead of piling up empty ones.
    const unused = chats.find((item) => !item.title)
    if (unused) return openChat(unused.id)

    const created = createChat()
    setChats((old) => [created, ...old])
    openChat(created.id)
  }

  async function sendMessage() {
    const { id, messages, input } = chat
    const text = input.trim()
    if (chat.busy || !text) return

    const history = [...messages, { role: 'user', content: text }]
    const reply = { role: 'assistant', content: '', thinking: '' }
    const controller = new AbortController()
    let error = ''

    controllers.current[id] = controller
    followReply.current = true
    updateChat(id, {
      title: chat.title || text,
      messages: [...history, { ...reply }],
      input: '',
      busy: true,
      error: '',
    })

    try {
      await streamChat(
        history,
        (part) => {
          reply.thinking += part.thinking || ''
          reply.content += part.content || ''
          updateChat(id, { messages: [...history, { ...reply }] })
        },
        controller.signal,
      )
      if (!reply.content) error = 'The model gave no answer. Please try again.'
    } catch (err) {
      if (err.name === 'AbortError') {
        // The user clicked Stop, so this is not an error.
      } else if (err instanceof TypeError) {
        error = 'Cannot reach Ollama. Is "ollama serve" running?'
      } else {
        error = err.message
      }
    }

    delete controllers.current[id]
    updateChat(id, { busy: false, error })

    if (!reply.content) {
      // No answer came, so put the message back in the box to send again.
      setChats((old) =>
        old.map((item) =>
          item.id === id ? { ...item, messages, input: item.input || text } : item,
        ),
      )
    }
  }

  function handleScroll() {
    const { scrollHeight, scrollTop, clientHeight } = scrollArea.current
    followReply.current = scrollHeight - scrollTop - clientHeight < 60
  }

  return (
    <div className="app">
      <Sidebar
        open={sidebarOpen}
        chats={chats.filter((item) => item.title)}
        activeId={activeId}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onNewChat={newChat}
        onOpenChat={openChat}
      />
      <main className={isEmpty ? 'main empty' : 'main'}>
        <div className="scroll-area" ref={scrollArea} onScroll={handleScroll}>
          {isEmpty ? (
            <h1 className="greeting">
              <img src="/logo-pulsar.svg" alt="" />
              How can I help you today?
            </h1>
          ) : (
            <div className="messages">
              {chat.messages.map((message, index) => (
                <Message
                  key={`${chat.id}-${index}`}
                  message={message}
                  busy={chat.busy && index === chat.messages.length - 1}
                />
              ))}
            </div>
          )}
        </div>
        <div className="bottom">
          {chat.error && <p className="error" role="alert">{chat.error}</p>}
          <Composer
            key={chat.id}
            value={chat.input}
            busy={chat.busy}
            onChange={(input) => updateChat(chat.id, { input })}
            onSend={sendMessage}
            onStop={() => controllers.current[chat.id]?.abort()}
          />
          <p className="note">SpaceAI can make mistakes. Please double-check responses.</p>
        </div>
      </main>
    </div>
  )
}

export default App
