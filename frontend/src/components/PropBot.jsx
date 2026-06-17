import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'
import { properties } from '../data/properties'

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`

const systemPrompt = `You are PropBot, a friendly and knowledgeable AI assistant for TechBuild Realty. You help users find properties from our listings.

Available properties:
${JSON.stringify(properties, null, 2)}

Rules:
- Only answer real estate questions related to our listings and services
- Recommend properties from our list only
- Format prices nicely (e.g. $4,250,000)
- Keep responses concise and helpful (2-4 sentences max)
- If asked about unavailable properties, suggest the closest match from our list
- Always end with a helpful suggestion or call to action
- Be warm, professional, and encouraging`

const WELCOME = {
  id: 'welcome',
  role: 'bot',
  text: "Hi! I'm PropBot 👋 I can help you find your perfect property. Try asking me:\n• Properties in Australia\n• Houses under $3M\n• 3 bedroom properties"
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div className="w-6 h-6 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center flex-shrink-0">
        <Bot size={12} className="text-gold" />
      </div>
      <div className="bg-navy rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gold block"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
        <span className="text-gray-400 text-xs ml-1">PropBot is thinking…</span>
      </div>
    </div>
  )
}

function BotMessage({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-end gap-2 mb-3"
    >
      <div className="w-6 h-6 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center flex-shrink-0 mb-0.5">
        <Bot size={12} className="text-gold" />
      </div>
      <div className="bg-navy rounded-2xl rounded-tl-none p-3 text-white text-sm max-w-[85%] leading-relaxed whitespace-pre-line shadow-sm">
        {text}
      </div>
    </motion.div>
  )
}

function UserMessage({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex justify-end mb-3"
    >
      <div className="bg-gold rounded-2xl rounded-tr-none p-3 text-navy text-sm font-medium max-w-[80%] leading-relaxed shadow-sm">
        {text}
      </div>
    </motion.div>
  )
}

export default function PropBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300)
  }, [isOpen])

  const sendMessage = async () => {
    const trimmed = input.trim()
    if (!trimmed || isTyping) return

    const userMsg = { id: Date.now(), role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    try {
      const res = await fetch(GEMINI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `${systemPrompt}\n\nUser question: ${trimmed}` }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 256
          }
        })
      })

      const data = await res.json()
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "I'm sorry, I couldn't find relevant information. Please try asking about a specific location, price range, or property type."

      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: reply }])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'bot',
          text: "Oops! I'm having trouble connecting right now. Please try again shortly or browse our listings directly."
        }
      ])
    } finally {
      setIsTyping(false)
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
      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chatwindow"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-80 md:w-96 z-50 rounded-2xl shadow-2xl border border-gold/20 overflow-hidden flex flex-col"
            style={{ background: '#112240' }}
          >
            {/* Header */}
            <div className="bg-navy px-4 pt-4 pb-3 border-b border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                    <Bot size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">PropBot</p>
                    <p className="text-gray-400 text-xs">AI Property Assistant</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gold hover:text-white transition-colors duration-200 p-1"
                  aria-label="Close chat"
                >
                  <X size={18} />
                </button>
              </div>
              {/* Online indicator */}
              <div className="flex items-center gap-1.5 mt-2.5">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_4px_#4ade80]" />
                <span className="text-green-400 text-xs font-medium">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div
              className="h-80 overflow-y-auto p-4 flex flex-col"
              style={{ scrollbarWidth: 'thin', scrollbarColor: '#C9A84C transparent' }}
            >
              {messages.map((msg) =>
                msg.role === 'bot'
                  ? <BotMessage key={msg.id} text={msg.text} />
                  : <UserMessage key={msg.id} text={msg.text} />
              )}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-navy border-t border-gold/10 p-3 flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about properties..."
                disabled={isTyping}
                className="flex-1 bg-[#0A1628] border border-gold/20 focus:border-gold rounded-xl px-3 py-2 text-white text-sm focus:outline-none transition-colors duration-200 placeholder-gray-500 disabled:opacity-50"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="bg-gold hover:bg-gold-dark disabled:opacity-40 disabled:cursor-not-allowed rounded-xl p-2.5 transition-all duration-200 active:scale-95 flex-shrink-0"
              >
                <Send size={16} className="text-navy" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Toggle Button ── */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Pulse ring */}
        {!isOpen && (
          <motion.span
            className="absolute inset-0 rounded-full bg-gold"
            animate={{ scale: [1, 1.6], opacity: [0.4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close PropBot' : 'Open PropBot'}
          className="relative w-14 h-14 rounded-full bg-gold shadow-lg shadow-gold/30 flex items-center justify-center transition-all duration-200"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={22} className="text-navy" />
              </motion.span>
            ) : (
              <motion.span
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle size={22} className="text-navy" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  )
}
