# Local Agent — Backend

Express server that bridges the React frontend to your local Ollama model.

## Run

```bash
cd backend
npm install
npm run dev
```

Starts on http://localhost:5000. Make sure Ollama is running first
(`ollama serve`, or it's already running if you've used `ollama run` before).

## Route

```
POST /api/chat
Body:     { "model": "qwen3:4b", "messages": [{ "role": "user", "content": "..." }, ...] }
Response: { "reply": "..." }
```

`messages` is the full conversation so far (the frontend keeps history per
chat session and sends it every time, so the model has context). `model` is
optional — falls back to the `DEFAULT_MODEL` constant in `server.js` if
omitted. Internally this is passed straight through to
`http://localhost:11434/api/chat` with `stream: false`.
