import { API_BASE_URL, USE_MOCK } from "../config";
import * as mock from "./mockInterviewApi";

// All calls assume a Spring Boot controller like:
//   POST /api/interview/sessions            -> start session
//   POST /api/interview/sessions/{id}/messages -> send answer, get next question
//   POST /api/interview/sessions/{id}/end    -> end session, get feedback
// Adjust paths here if your backend uses different ones — this is the only file
// you need to touch to rewire the frontend to a real backend.

async function handle(res) {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API error ${res.status}: ${text || res.statusText}`);
  }
  return res.json();
}

export async function startInterview({ role, level, type }) {
  if (USE_MOCK) return mock.startInterview({ role, level, type });
  const res = await fetch(`${API_BASE_URL}/api/interview/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, level, type }),
  });
  return handle(res); // expected: { sessionId, message }
}

export async function sendAnswer(sessionId, message) {
  if (USE_MOCK) return mock.sendAnswer(sessionId, message);
  const res = await fetch(
    `${API_BASE_URL}/api/interview/sessions/${sessionId}/messages`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    }
  );
  return handle(res); // expected: { message }
}

export async function endInterview(sessionId) {
  if (USE_MOCK) return mock.endInterview(sessionId);
  const res = await fetch(
    `${API_BASE_URL}/api/interview/sessions/${sessionId}/end`,
    { method: "POST" }
  );
  return handle(res); // expected: { feedback }
}
