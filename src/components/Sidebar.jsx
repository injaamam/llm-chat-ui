function Sidebar({ open, chats, activeId, onToggle, onNewChat, onOpenChat }) {
  return (
    <>
      <button
        type="button"
        className="icon-button sidebar-toggle"
        aria-label={open ? 'Close sidebar' : 'Open sidebar'}
        aria-expanded={open}
        onClick={onToggle}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M9 4v16" />
        </svg>
      </button>

      {open && (
        <>
          <div className="backdrop" onClick={onToggle} />
          <aside className="sidebar">
            <div className="brand">
              <img src="/logo-pulsar.svg" alt="" />
              SpaceAI
            </div>
            <button type="button" className="new-chat" onClick={onNewChat}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New chat
            </button>
            {chats.length > 0 && (
              <nav className="recents" aria-label="Recent chats">
                <h2>Recents</h2>
                {chats.map((chat) => (
                  <button
                    key={chat.id}
                    type="button"
                    className="recent"
                    aria-current={chat.id === activeId ? 'page' : undefined}
                    title={chat.title}
                    onClick={() => onOpenChat(chat.id)}
                  >
                    {chat.title}
                  </button>
                ))}
              </nav>
            )}
          </aside>
        </>
      )}
    </>
  )
}

export default Sidebar
