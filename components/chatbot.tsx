"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send, Phone, FileText, Moon, Sun } from "lucide-react"
import { knowledgeBase, CONFIG } from "@/lib/chatbot-config"
import { findBestIntent } from "@/lib/chatbot-engine"
import * as icon from 'react-icons/fa'

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  suggestions?: string[]
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load chat history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("chat-history")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setMessages(parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })))
      } catch (e) {
        // Ignore parse errors
      }
    } else {
      // Welcome message
      addBotMessage(`Bonjour ! 👋 Je suis votre assistant virtuel. Comment puis-je vous aider aujourd'hui ?`, [
        "Entretien ménager",
        "Garde d'enfants",
        "Accompagnement aînés",
        "Demander un devis",
      ])
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chat-history", JSON.stringify(messages))
    }
  }, [messages])

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const addBotMessage = (text: string, suggestions?: string[]) => {
    const msg: Message = {
      id: Date.now().toString(),
      text,
      sender: "bot",
      timestamp: new Date(),
      suggestions,
    }
    setMessages((prev) => [...prev, msg])
  }

  const addUserMessage = (text: string) => {
    const msg: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, msg])
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userInput = input.trim()
    setInput("")
    addUserMessage(userInput)

    setIsTyping(true)

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Find best matching intent
    const result = findBestIntent(userInput, knowledgeBase)

    if (result.score > 0.3) {
      addBotMessage(result.intent.answer, result.intent.followUps)
    } else {
      // Fallback
      addBotMessage(
        `Je ne suis pas sûr de bien comprendre votre demande. Pourriez-vous reformuler ou choisir un de nos services principaux ?`,
        ["Entretien ménager", "Garde d'enfants", "Accompagnement aînés", "Parler à un humain"],
      )
    }

    setIsTyping(false)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion)
    setTimeout(() => handleSend(), 100)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const clearHistory = () => {
    setMessages([])
    localStorage.removeItem("chat-history")
    addBotMessage(`Conversation réinitialisée. Comment puis-je vous aider ?`, [
      "Entretien ménager",
      "Garde d'enfants",
      "Accompagnement aînés",
    ])
  }

  return (
    <>
      {/* Floating button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="lg"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 transition-transform hover:scale-110"
        aria-label="Ouvrir le chat"
      >
        {isOpen ? <X className="h-6 w-6" /> : <icon.FaWhatsapp className="h-6 w-6" />}
      </Button>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[calc(100vw-3rem)] max-w-md sm:w-full sm:max-w-md md:max-w-[420px] h-[calc(100vh-5rem)] max-h-[650px] bg-card border border-border rounded-2xl shadow-2xl z-50 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-border bg-primary text-primary-foreground rounded-t-2xl shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <icon.FaWhatsapp className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-sm sm:text-base truncate">{CONFIG.companyName}</h3>
                <p className="text-xs opacity-90 truncate">Assistant virtuel</p>
              </div>
            </div>
            <div className="flex gap-1 sm:gap-2 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                aria-label="Fermer le chat"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-1.5 sm:gap-2 p-2 sm:p-3 border-b border-border bg-muted/30 shrink-0">
            {CONFIG.phone && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-xs bg-transparent h-8"
                onClick={() => window.open(`tel:${CONFIG.phone}`)}
              >
                <Phone className="h-3 w-3 sm:mr-1" />
                <span className="hidden sm:inline">Appeler</span>
              </Button>
            )}
            {CONFIG.whatsapp && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-xs bg-transparent h-8"
                onClick={() => window.open(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`)}
              >
                <icon.FaWhatsapp className="h-3 w-3 sm:mr-1" />
                <span className="hidden sm:inline">WhatsApp</span>
              </Button>
            )}
            {CONFIG.quoteUrl && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-xs bg-transparent h-8"
                onClick={() => window.open(CONFIG.quoteUrl, "_blank")}
              >
                <FileText className="h-3 w-3 sm:mr-1" />
                <span className="hidden sm:inline">Devis</span>
              </Button>
            )}
          </div>

          <div className="flex-1 min-h-0 overflow-hidden">
            <div className="h-full overflow-y-auto p-3 sm:p-4" ref={scrollRef}>
              <div className="space-y-3 sm:space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 break-words ${
                          message.sender === "user"
                            ? "bg-primary text-primary-foreground rounded-br-sm"
                            : "bg-muted text-foreground rounded-bl-sm"
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                      </div>
                    </div>

                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 pl-2">
                        {message.suggestions.map((suggestion, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            className="text-xs rounded-full bg-transparent h-7"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-foreground rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <span
                          className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4 border-t border-border bg-background shrink-0">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Écrivez votre message..."
                className="flex-1 text-sm"
              />
              <Button onClick={handleSend} size="icon" disabled={!input.trim()} className="shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex justify-between items-center mt-2 gap-2">
              <button
                onClick={clearHistory}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors truncate"
              >
                Effacer l'historique
              </button>
              <p className="text-xs text-muted-foreground hidden sm:block">Appuyez sur Entrée pour envoyer</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
