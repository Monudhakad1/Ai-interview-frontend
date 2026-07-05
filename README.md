# AI Interview Practice — Frontend

Simple React (Vite) chat UI for an AI mock-interview app. Built to plug into a
Spring Boot + Spring AI backend later. No UI framework, no state library —
just React state, so it's easy to read and rewire.

## Run it now (mock mode, no backend needed)

```bash
npm install
npm run dev
```

`.env` already has `VITE_USE_MOCK=true`, so it runs with a fake AI that
returns canned questions/feedback. Good for building/testing the UI before
your backend exists.

## Project structure

```
src/
  config.js                     -> API_BASE_URL, USE_MOCK flags (read from .env)
  services/
    interviewApi.js             -> REAL calls to Spring Boot (fetch based)
    mockInterviewApi.js         -> FAKE calls, used when USE_MOCK=true
  components/
    SetupScreen.jsx             -> role/level/type picker, starts session
    ChatWindow.jsx              -> message list + end-interview button
    ChatInput.jsx               -> textarea + send
    MessageBubble.jsx           -> single chat bubble
  App.jsx                       -> state machine: setup -> chat -> ended
```

## Connecting to your Spring Boot backend

### 1. Turn off mock mode

In `.env`:
```
VITE_USE_MOCK=false
VITE_API_BASE_URL=http://localhost:8080
```

### 2. Expected REST contract

`src/services/interviewApi.js` calls three endpoints. Build these in Spring
Boot (Spring AI's `ChatClient` + `ChatMemory` per session maps onto this
naturally):

**Start a session**
```
POST /api/interview/sessions
Body:     { "role": "Backend (Java/Spring)", "level": "Fresher / Entry-level", "type": "Technical" }
Response: { "sessionId": "abc123", "message": "First interview question..." }
```

**Send an answer, get next question**
```
POST /api/interview/sessions/{sessionId}/messages
Body:     { "message": "user's answer text" }
Response: { "message": "AI's next question or follow-up" }
```

**End session, get feedback**
```
POST /api/interview/sessions/{sessionId}/end
Response: { "feedback": "Summary of strengths/weaknesses..." }
```

If your controller uses different paths or field names, `interviewApi.js` is
the *only* file you need to edit — the components don't know or care how the
data gets fetched.

### 3. CORS

Spring Boot will reject requests from `localhost:5173` (Vite's dev port)
unless you allow it. Quick way, on your controller:

```java
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/interview")
public class InterviewController { ... }
```

Or globally in a `WebMvcConfigurer` bean if you'll have multiple controllers.

### 4. Session state on the backend

Keep it simple to start: an in-memory `Map<String, ChatMemory>` keyed by
`sessionId` (UUID) is enough. Move to Redis/DB only if you need sessions to
survive a restart — not needed for a portfolio project.

### 5. Suggested Spring AI prompt shape

System prompt built from `{role, level, type}` at session start, e.g.:

> You are a strict but fair technical interviewer conducting a {type}
> interview for a {level} {role} candidate. Ask one question at a time,
> follow up on weak or vague answers, and don't reveal the answer.

Then just keep appending to `ChatMemory` per session and let Spring AI
handle context.

## Next steps once backend is live

- Set `VITE_USE_MOCK=false`, run `npm run dev`, and test end-to-end.
- Optional: stream AI responses token-by-token via SSE/WebSocket instead of
  waiting for the full reply — only worth doing after the basic flow works.
- Optional: add auth (JWT) once you want to save past interview history.

## Build for production

```bash
npm run build
```
Outputs static files to `dist/` — deployable to Vercel/Netlify, or served as
static resources from the Spring Boot app itself if you want one deployable.
