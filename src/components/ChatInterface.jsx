import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Lightbulb, Target, Rocket } from 'lucide-react'
import Button from './Button'
import Card from './Card'
import { useAI } from '../contexts/AIContext'
import { useUser } from '../contexts/UserContext'

const ChatInterface = () => {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const { generateResponse } = useAI()
  const { user, updateUser } = useUser()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Initial welcome message
    if (messages.length === 0) {
      setMessages([
        {
          id: 1,
          type: 'ai',
          content: `Welcome to BuilderBuddy AI! 👋

I'm your AI copilot for launching revenue-generating apps fast. I'll help you:

🎯 **Refine your idea** and identify your target audience
🚀 **Generate 3 MVP options** with revenue models  
📊 **Prioritize pain points** for maximum impact
📈 **Create a launch blueprint** for user acquisition
⚙️ **Recommend the right tools** for your skill level

To get started, tell me about your app idea or just say "Hello" and I'll guide you through some questions!`
        }
      ])
    }
  }, [])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const aiResponse = await generateResponse(inputValue, messages, user)
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error generating AI response:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment."
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const startQuickFlow = async (flowType) => {
    const prompts = {
      ideation: "I have a rough app idea and need help refining it and identifying my target audience.",
      mvp: "I know my app idea and need help creating MVP options with revenue models.",
      launch: "I have my MVP planned and need a launch strategy for user acquisition."
    }

    setInputValue(prompts[flowType])
    setTimeout(() => handleSendMessage(), 100)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Quick Start Cards */}
      {messages.length <= 1 && (
        <div className="mb-6">
          <h2 className="text-heading1 mb-4 text-center">Quick Start</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => startQuickFlow('ideation')}>
              <div className="text-center">
                <Lightbulb className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="text-heading2 mb-2">Refine My Idea</h3>
                <p className="text-caption">Get help scoping and defining your app concept</p>
              </div>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => startQuickFlow('mvp')}>
              <div className="text-center">
                <Target className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="text-heading2 mb-2">Generate MVPs</h3>
                <p className="text-caption">Create actionable MVP plans with revenue models</p>
              </div>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => startQuickFlow('launch')}>
              <div className="text-center">
                <Rocket className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="text-heading2 mb-2">Launch Strategy</h3>
                <p className="text-caption">Get a blueprint for user acquisition and growth</p>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.type === 'user' ? 'bg-primary ml-3' : 'bg-accent mr-3'}`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              <Card className={`${message.type === 'user' ? 'bg-primary text-white' : 'bg-surface'}`}>
                <div className="text-body whitespace-pre-wrap">{message.content}</div>
              </Card>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <Card>
                <div className="flex items-center space-x-2">
                  <div className="animate-pulse flex space-x-1">
                    <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-caption">BuilderBuddy is thinking...</span>
                </div>
              </Card>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex space-x-3">
          <div className="flex-1">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Tell me about your app idea or ask for guidance..."
              className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent text-body"
              rows={3}
              disabled={isLoading}
            />
          </div>
          <Button
            variant="accent"
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="h-fit"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mt-2 text-caption text-center">
          💡 Tip: Be specific about your goals, target audience, and technical experience for better guidance
        </div>
      </div>
    </div>
  )
}

export default ChatInterface