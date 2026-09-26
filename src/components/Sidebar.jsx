export default function Sidebar({ hidden, onNewChat, history, activeId }) {
  return (
    <div className={`sidebar${hidden ? ' hidden' : ''}`}>
      <button className="new-chat" onClick={onNewChat}>
        + New chat
      </button>
      <div className="history-label">Recent</div>
      {history.map((item) => (
        <div
          key={item.id}
          className={`history-item${item.id === activeId ? ' active' : ''}`}
        >
          {item.title}
        </div>
      ))}
    </div>
  )
}
