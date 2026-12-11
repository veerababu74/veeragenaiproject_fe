import { useEffect, useRef, useState } from 'react'
import { Bot, MessageCircle, Send, X } from 'lucide-react'
import { portfolioApi } from '../../lib/portfolioApi'
import './PortfolioChatbot.css'

const QUICK_SUGGESTIONS = [
  'Experience',
  'Skills',
  'Projects',
  'Education',
  'Contact',
]

const DEFAULT_INTRO =
  "Hey there! I'm Veera's portfolio assistant. Ask me about his skills, experience, projects, or anything else!"

function formatChatMessage(text) {
  if (!text) return null
  return text.split('\n').map((rawLine, idx) => {
    const trimmed = rawLine.trim()
    if (!trimmed) return <br key={`br-${idx}`} />
    const isBullet = /^[-•*]\s+/.test(trimmed)
    const content = isBullet ? trimmed.replace(/^[-•*]\s+/, '') : trimmed
    const parts = content.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j}>{part.slice(2, -2)}</strong>
      }
      return part
    })
    if (isBullet) {
      return (
        <div key={idx} className="pf-chat-bullet">
          <span>•</span>
          <span>{parts}</span>
        </div>
      )
    }
    return <p key={idx} className="pf-chat-para">{parts}</p>
  })
}

export default function PortfolioChatbot({ settings }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const botName = settings?.chatbot_name || "Veera's Assistant"
  const botAvatar = settings?.chatbot_avatar_url || ''
  const introMessage = settings?.chatbot_intro_message || DEFAULT_INTRO

  const [messages, setMessages] = useState([])
  const endRef = useRef(null)

  const displayedMessages = [{ role: 'assistant', content: introMessage }, ...messages]

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  async function sendMessage(text) {
    const prompt = (text ?? input).trim()
    if (!prompt || loading) return
    setInput('')
    setShowSuggestions(false)
    setMessages((prev) => [...prev, { role: 'user', content: prompt }])
    setLoading(true)
    try {
      const res = await portfolioApi.chat(prompt)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: res?.response || 'I did not receive a reply. Please try again.' },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again shortly." },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pf-chatbot-root">
      {open && (
        <section className="pf-chatbot-window" aria-label="Portfolio AI Assistant">
          <header className="pf-chatbot-header">
            <div className="pf-chatbot-id">
              {botAvatar ? (
                <img src={botAvatar} alt={botName} className="pf-chatbot-avatar-img" />
              ) : (
                <span className="pf-chatbot-avatar"><Bot size={18} /></span>
              )}
              <div>
                <h4>{botName}</h4>
                <span className="pf-chatbot-status"><i /> Online</span>
              </div>
            </div>
            <button type="button" className="pf-chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </header>

          <div className="pf-chatbot-messages">
            {displayedMessages.map((msg, idx) => (
              <div key={idx} className={`pf-chat-msg ${msg.role}`}>
                <div className="pf-chat-bubble">
                  {msg.role === 'assistant' ? formatChatMessage(msg.content) : msg.content}
                </div>
              </div>
            ))}

            {showSuggestions && messages.length === 0 && !loading && (
              <div className="pf-chat-suggestions">
                {QUICK_SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => sendMessage(`Tell me about Veera's ${item.toLowerCase()}`)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="pf-chat-msg assistant">
                <div className="pf-chat-bubble pf-chat-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="pf-chatbot-input"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage()
            }}
          >
            <input
              type="text"
              placeholder="Ask about Veera's work..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`pf-chatbot-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close Ask Veera chat' : 'Open Ask Veera chat'}
        title="Ask Veera"
      >
        {open ? (
          <X size={20} />
        ) : (
          <>
            <MessageCircle size={19} />
            <span>Ask Veera</span>
          </>
        )}
      </button>
    </div>
  )
}
