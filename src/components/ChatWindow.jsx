import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble.jsx'
import TypingIndicator from './TypingIndicator.jsx'
import Composer from './Composer.jsx'

export default function ChatWindow({
  messages,
  isTyping,
  onSend,
  onToggleSidebar,
}) {
  const messagesRef = useRef(null)

  useEffect(() => {
    const el = messagesRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, isTyping])

  return (
    <div className="app">
      <header className="chat-header">
        <button className="menu-btn" onClick={onToggleSidebar}>
          ☰
        </button>
        <div className="avatar">AI</div>
        <div className="header-text">
          <h1>Assistant</h1>
          <p>
            <span className="status-dot"></span>Online
          </p>
        </div>
      </header>

      <div className="messages" ref={messagesRef}>
        {messages.map((m) => (
          <MessageBubble key={m.id} role={m.role} text={m.text} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      <Composer onSend={onSend} />
    </div>
  )
}
