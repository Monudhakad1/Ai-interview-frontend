import { useState, useEffect, useRef } from "react";
import SetupScreen from "./components/SetupScreen";
import ChatWindow from "./components/ChatWindow";
import SessionSidebar from "./components/SessionSidebar";
import { startInterview, sendAnswer, endInterview } from "./services/interviewApi";
import "./App.css";

export default function App() {
  const [config, setConfig] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [starting, setStarting] = useState(false);
  const [sending, setSending] = useState(false);
  const [ended, setEnded] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [error, setError] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (sessionId && !ended) {
      timerRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [sessionId, ended]);

  async function handleStart(cfg) {
    setStarting(true);
    setError(null);
    try {
      const { sessionId, message } = await startInterview(cfg);
      setConfig(cfg);
      setSessionId(sessionId);
      setMessages([{ role: "ai", content: message }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting(false);
    }
  }

  async function handleSend(text) {
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setSending(true);
    setError(null);
    try {
      const { message } = await sendAnswer(sessionId, text);
      setMessages((prev) => [...prev, { role: "ai", content: message }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  async function handleEnd() {
    setSending(true);
    try {
      const { feedback } = await endInterview(sessionId);
      setFeedback(feedback);
      setEnded(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  const questionCount = messages.filter((m) => m.role === "ai").length;

  return (
    <div className="app">
      {error && <div className="error-banner">{error}</div>}
      {!sessionId ? (
        <SetupScreen onStart={handleStart} starting={starting} />
      ) : (
        <div className="interview-shell">
          <SessionSidebar
            config={config}
            questionCount={questionCount}
            elapsedSeconds={elapsed}
            onEnd={handleEnd}
            ended={ended}
          />
          <ChatWindow
            messages={messages}
            questionCount={questionCount}
            onSend={handleSend}
            sending={sending}
            ended={ended}
            feedback={feedback}
          />
        </div>
      )}
    </div>
  );
}
