import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import ChatWindow from './components/ChatWindow.jsx'

const SEED_MESSAGES = [
  { id: 1, role: 'bot', text: "Hi! I'm your AI assistant. Ask me anything." },
  { id: 2, role: 'user', text: 'Can you help me plan a trip to Goa?' },
  {
    id: 3,
    role: 'bot',
    text: 'Of course — how many days are you thinking, and are you looking for beaches, nightlife, or a quieter trip?',
  },
]

const HISTORY = [
  { id: 1, title: 'Planning a Goa trip' },
  { id: 2, title: 'Resume feedback' },
  { id: 3, title: 'React state question' },
  { id: 4, title: 'Weekend project ideas' },
  { id: 5, title: 'Debugging a fetch call' },
]

const REPLIES = [
  "Got it — let me put that together for you.",
  "That sounds like a solid plan. Here's a suggestion.",
  'I can definitely help with that.',
  "Here's what I'd recommend based on what you said.",
]

let nextId = SEED_MESSAGES.length + 1

export default function App() {
  const [messages, setMessages] = useState(SEED_MESSAGES)
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarHidden, setSidebarHidden] = useState(true) // starts collapsed on mobile; desktop CSS overrides this

  function handleSend(text) {
    const userMsg = { id: nextId++, role: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    // Frontend-only demo: swap this timeout for a real API call
    // (e.g. fetch to your backend / an AI provider) when you wire one up.
    setTimeout(() => {
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)]
      setMessages((prev) => [...prev, { id: nextId++, role: 'bot', text: reply }])
      setIsTyping(false)
    }, 1100 + Math.random() * 500)
  }

  function handleNewChat() {
    setMessages(SEED_MESSAGES)
    setSidebarHidden(true)
  }

  return (
    <div className="shell">
      <Sidebar
        hidden={sidebarHidden}
        onNewChat={handleNewChat}
        history={HISTORY}
        activeId={1}
      />
      <ChatWindow
        messages={messages}
        isTyping={isTyping}
        onSend={handleSend}
        onToggleSidebar={() => setSidebarHidden((v) => !v)}
      />
    </div>
  )
}
