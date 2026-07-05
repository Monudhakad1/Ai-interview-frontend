export default function MessageBubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`bubble-row ${isUser ? "right" : "left"}`}>
      {!isUser && <div className="avatar ai-avatar">AI</div>}
      <div className={`bubble ${isUser ? "user" : "ai"}`}>{content}</div>
      {isUser && <div className="avatar user-avatar">You</div>}
    </div>
  );
}
