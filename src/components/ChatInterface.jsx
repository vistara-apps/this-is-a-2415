import React, { useRef, useEffect } from 'react'
import { useApp } from '../contexts/AppContext'
import { Send, Loader2 } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'

function ChatInterface({ onSubmit, currentInput, setCurrentInput, isProcessing, placeholder = "Ask me anything..." }) {
  const { state } = useApp()
  const { messages } = state
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (currentInput.trim() && !isProcessing) {
      if (onSubmit) {
        onSubmit(e)
      }
    }
  }

  const formatMessage = (content) => {
    // Split by double newlines to create paragraphs
    const paragraphs = content.split('\n\n')
    return paragraphs.map((paragraph, index) => {
      // Handle numbered lists
      if (paragraph.match(/^\d+\./m)) {
        const items = paragraph.split('\n').filter(line => line.trim())
        return (
          <ol key={index} className="list-decimal list-inside space-y-2 mb-4">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="text-text-primary">
                {item.replace(/^\d+\.\s*/, '')}
              </li>
            ))}
          </ol>
        )
      }
      
      // Handle bullet points
      if (paragraph.includes('•') || paragraph.includes('-')) {
        const items = paragraph.split('\n').filter(line => line.trim())
        return (
          <ul key={index} className="list-disc list-inside space-y-2 mb-4">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="text-text-primary">
                {item.replace(/^[•\-]\s*/, '')}
              </li>
            ))}
          </ul>
        )
      }
      
      // Regular paragraph
      return (
        <p key={index} className="text-text-primary mb-4 last:mb-0">
          {paragraph}
        </p>
      )
    })
  }

  return (
    <div className="flex flex-col h-[600px]">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-3xl ${
                message.role === 'user'
                  ? 'bg-primary text-white rounded-lg rounded-br-sm'
                  : 'bg-surface border border-gray-200 rounded-lg rounded-bl-sm'
              } p-4 shadow-card`}
            >
              {message.role === 'user' ? (
                <p className="body">{message.content}</p>
              ) : (
                <div className="prose prose-sm max-w-none">
                  {formatMessage(message.content)}
                </div>
              )}
              
              {message.type === 'project_plan' && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button variant="primary" size="sm">
                    Save Project Plan
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-surface border border-gray-200 rounded-lg rounded-bl-sm p-4 shadow-card">
              <div className="flex items-center gap-2 text-text-secondary">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <Card>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={isProcessing}
          />
          <Button
            type="submit"
            variant="primary"
            disabled={!currentInput.trim() || isProcessing}
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default ChatInterface