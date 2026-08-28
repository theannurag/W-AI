# W-AI — Offline AI Agent 🤖

> A privacy-focused AI assistant that runs Large Language Models locally using Ollama — without requiring cloud AI APIs.

W-AI is a full-stack AI chat application built to provide a ChatGPT-like experience while running AI inference locally on your computer.

## ✨ Features

- 🤖 Fully offline AI inference
- 🔒 Privacy-focused local conversations
- 💬 Multiple chat sessions
- 🧠 Conversation history and context
- 🔄 Ollama model selection
- 💻 Coding and debugging assistance
- 📄 Code and file input
- ⚡ Local LLM inference
- 🎨 Modern responsive chat interface
- 🌐 REST API with Express.js

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API
- CORS

### AI
- Ollama
- Local Large Language Models
- Default Model: `qwen3:4b`

## 🏗️ Architecture

```text
React Frontend
      ↓
Node.js + Express
      ↓
Ollama API
      ↓
Local LLM
      ↓
AI Response
