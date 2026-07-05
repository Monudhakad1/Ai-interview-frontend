// Fake backend so you can build/test the UI before Spring Boot is ready.
// Same shape as interviewApi.js — swap is controlled by USE_MOCK in config.js.

const QUESTIONS = [
  "Tell me about a project you're proud of and the trade-offs you made.",
  "How would you design a rate limiter for an API?",
  "Explain how Kafka consumer groups handle partition rebalancing.",
  "What happens when two threads modify a shared HashMap concurrently?",
  "Walk me through how you'd debug a production 500 error with no logs.",
];

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function startInterview({ role, level, type }) {
  await delay(600);
  return {
    sessionId: "mock-session-1",
    message: `Alright, let's begin your ${level} ${type} interview for the ${role} role. ${QUESTIONS[0]}`,
  };
}

let qIndex = 1;

export async function sendAnswer(_sessionId, _message) {
  await delay(700);
  const q = QUESTIONS[qIndex % QUESTIONS.length];
  qIndex++;
  return { message: `Good, noted. Next question: ${q}` };
}

export async function endInterview(_sessionId) {
  await delay(500);
  qIndex = 1;
  return {
    feedback:
      "Mock feedback: You communicated clearly and structured your answers well. Work on quantifying impact with numbers and mentioning trade-offs explicitly.",
  };
}
