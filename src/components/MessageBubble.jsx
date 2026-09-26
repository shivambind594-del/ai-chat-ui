export default function MessageBubble({ role, text }) {
  return (
    <div className={`row ${role}`}>
      <div className="bubble">{text}</div>
    </div>
  )
}
