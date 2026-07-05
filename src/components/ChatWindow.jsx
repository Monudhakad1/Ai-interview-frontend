import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatWindow({ messages, questionCount, onSend, sending, ended, feedback }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, feedback]);

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-title">AI Interviewer</span>
        {!ended && <span className="q-badge">Q{String(questionCount).padStart(2, "0")}</span>}
        {ended && <span className="q-badge done-badge">Wrapped up</span>}
      </div>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
        {sending && (
          <div className="bubble-row left">
            <div className="avatar ai-avatar">AI</div>
            <div className="bubble ai typing">
              <span className="cursor">▋</span> thinking
            </div>
          </div>
        )}
        {ended && feedback && (
          <div className="feedback-box">
            <span className="eyebrow">FEEDBACK</span>
            <p>{feedback}</p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {!ended && <ChatInput onSend={onSend} disabled={sending} />}
    </div>
  );
}
