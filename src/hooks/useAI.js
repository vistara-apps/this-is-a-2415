import { useState } from 'react'
import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export function useAI() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateResponse = async (messages, options = {}) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages,
        temperature: 0.7,
        max_tokens: 2000,
        ...options,
      })

      const content = response.choices[0]?.message?.content
      if (!content) {
        throw new Error('No response generated')
      }

      return content
    } catch (err) {
      console.error('AI API Error:', err)
      setError(err.message)
      
      // Fallback response for demo purposes
      if (messages[messages.length - 1]?.content?.toLowerCase().includes('你好')) {
        return `Great to meet you! 🚀 Let's turn your idea into a real product that makes money.

I'll help you through a simple process:

**1. Tell me about your idea** - What problem do you want to solve? Even a rough concept is fine!

**2. Who's your target audience?** - Who specifically has this problem?

**3. Your technical experience** - Are you a beginner, intermediate, or advanced developer?

**4. Your main goal** - Are you looking to learn, make side income, or build a full business?

Don't worry if you don't have all the answers yet - that's what I'm here for! What's your app or project idea?`
      }
      
      return "I'm having trouble connecting to my AI service right now. Please try again in a moment, or check that your API key is properly configured."
    } finally {
      setIsLoading(false)
    }
  }

  return {
    generateResponse,
    isLoading,
    error,
  }
}