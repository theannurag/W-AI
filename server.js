import express from 'express'
import cors from 'cors'

const PORT = process.env.PORT || 5000
const OLLAMA_URL = 'http://localhost:11434/api/chat'
const DEFAULT_MODEL = 'qwen3:4b'

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/chat', async (req, res) => {
  const { model, messages } = req.body
  if (!Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'messages array is required' })
  }

  try {
    const response = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: model || DEFAULT_MODEL, messages, stream: false }),
    })
    if (!response.ok) throw new Error(`Ollama responded ${response.status}`)
    const data = await response.json()
    res.json({ reply: data.message.content })
  } catch (err) {
    console.error('Ollama call failed:', err.message)
    res.status(502).json({ error: 'Could not reach Ollama. Is `ollama serve` running?' })
  }
})

app.listen(PORT, () => console.log(`Backend running → http://localhost:${PORT}`))
