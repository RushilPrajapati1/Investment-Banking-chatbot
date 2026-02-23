import { useState, useRef, useEffect } from 'react'
import './App.css'

const OLLAMA_URL = 'http://127.0.0.1:11434'
const MODEL = 'learning-coach'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('Ready. Make sure Ollama is running and the learning-coach model is loaded.')
  const [statusError, setStatusError] = useState(false)
  const chatEndRef = useRef(null)

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  useEffect(scrollToBottom, [messages])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || loading) return

    setInput('')
    setStatusError(false)
    setStatus('')
    const userMessage = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    try {
      const response = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: MODEL,
          messages: [...messages, userMessage].map((m) => ({ role: m.role, content: m.content })),
          stream: false,
        }),
      })

      if (!response.ok) {
        const err = await response.text()
        throw new Error(err || `HTTP ${response.status}`)
      }

      const data = await response.json()
      const assistantContent = data.message?.content ?? 'No response.'
      setMessages((prev) => [...prev, { role: 'assistant', content: assistantContent }])
      setStatus('')
    } catch (err) {
      setStatus(err.message || 'Failed to get response. Is Ollama running?')
      setStatusError(true)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      <header className="header">Learning Coach</header>

      <div className="chat">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            <div className="role">{msg.role === 'user' ? 'You' : 'Coach'}</div>
            <div className="content">{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div className="message assistant">
            <div className="role">Coach</div>
            <div className="content">Thinking...</div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {(status || statusError) && (
        <div className={`status ${statusError ? 'error' : ''}`}>{status || 'Ready.'}</div>
      )}

      <div className="input-row">
        <textarea
          className="input"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={loading}
        />
        <button className="send" onClick={sendMessage} disabled={loading || !input.trim()}>
          Send
        </button>
      </div>
    </>
  )
}

export default App
