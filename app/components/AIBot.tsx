"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, Send, X, Minimize2, Maximize2 } from "lucide-react"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

const botResponses = [
  "Hi! I'm the AI assistant for this portfolio. How can I help you today?",
  "I can tell you about the developer's skills, projects, and experience. What would you like to know?",
  "This portfolio showcases full-stack development expertise in React, Node.js, and modern web technologies.",
  "The developer specializes in creating responsive web applications and mobile apps using React Native.",
  "Would you like to know more about any specific project or technology?",
  "Feel free to ask about the developer's experience, skills, or how to get in touch!",
  "I'm here to help you learn more about this amazing developer's work and capabilities.",
]

export default function AIBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Dispatch event when AI bot opens/closes
  useEffect(() => {
    const event = new CustomEvent("aiBotToggle", { detail: { isOpen } })
    window.dispatchEvent(event)
  }, [isOpen])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message
      setTimeout(() => {
        addBotMessage(botResponses[0])
      }, 500)
    }
  }, [isOpen])

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const generateBotResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("skill") || lowerMessage.includes("technology")) {
      return "The developer is skilled in HTML, CSS, JavaScript, TypeScript, React.js, React Native, Next.js, Node.js, MongoDB, Python, and Tailwind CSS. They specialize in full-stack development!"
    } else if (lowerMessage.includes("project") || lowerMessage.includes("work")) {
      return "You can check out amazing projects including e-commerce platforms, mobile apps, restaurant dashboards, and more in the portfolio section. Each project showcases different technologies and skills!"
    } else if (lowerMessage.includes("contact") || lowerMessage.includes("hire")) {
      return "You can contact the developer through LinkedIn, GitHub, Upwork, Fiverr, or email at qirrat82@gmail.com. They're available for freelance opportunities and full-time positions!"
    } else if (lowerMessage.includes("experience")) {
      return "The developer has extensive experience in full-stack development, creating modern web applications and mobile apps. They're based in Sydney, Australia and work with cutting-edge technologies."
    } else if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return "Hello! Great to meet you! I'm here to help you learn more about this talented full-stack developer. What would you like to know?"
    } else {
      return botResponses[Math.floor(Math.random() * (botResponses.length - 1)) + 1]
    }
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    addUserMessage(inputValue)
    setInputValue("")
    setIsTyping(true)

    // Simulate bot typing delay
    setTimeout(
      () => {
        setIsTyping(false)
        addBotMessage(generateBotResponse(inputValue))
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              height: isMinimized ? "45px" : "320px", // Smaller height
              width: isMinimized ? "220px" : "280px", // Smaller width
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-3 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden"
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-pink-500 p-2.5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <motion.div
                    className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    <Bot className="w-3.5 h-3.5" />
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-xs font-poppins">AI Assistant</h4>
                    <p className="text-xs opacity-90 font-inter">{isTyping ? "Typing..." : "Online"}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
                  </button>
                  <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            {!isMinimized && (
              <>
                <div className="h-52 overflow-y-auto p-2.5 space-y-2.5">
                  {" "}
                  {/* Smaller height and padding */}
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-xs px-2.5 py-1.5 rounded-lg text-xs ${
                          message.isBot ? "bg-gray-100 text-gray-800" : "bg-primary text-white"
                        }`}
                      >
                        <p className="font-inter leading-relaxed">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.isBot ? "text-gray-500" : "text-white/70"}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gray-100 px-2.5 py-1.5 rounded-lg">
                        <div className="flex space-x-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-1 h-1 bg-gray-400 rounded-full"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{
                                duration: 0.6,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-2.5 border-t border-gray-200">
                  <div className="flex space-x-1.5">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      className="flex-1 px-2 py-1 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent text-xs font-inter"
                    />
                    <motion.button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim()}
                      className="w-7 h-7 bg-primary hover:bg-primary/90 disabled:bg-gray-300 text-white rounded-full flex items-center justify-center transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Send className="w-3 h-3" />
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Bot Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-12 h-12 bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(161, 14, 75, 0.4)",
            "0 0 0 8px rgba(161, 14, 75, 0)",
            "0 0 0 0 rgba(161, 14, 75, 0)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-5 h-5 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Bot className="w-5 h-5 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification dot */}
        <motion.div
          className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          <span className="text-xs text-white font-bold">AI</span>
        </motion.div>
      </motion.button>
    </div>
  )
}
