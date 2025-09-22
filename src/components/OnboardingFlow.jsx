import React, { useState, useEffect } from 'react'
import { useApp } from '../contexts/AppContext'
import { useAI } from '../hooks/useAI'
import { MessageCircle, Sparkles, Target, DollarSign } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import InputWithLabel from './ui/InputWithLabel'
import ChatInterface from './ChatInterface'

function OnboardingFlow() {
  const { state, setOnboardingStep, addMessage, setUser, completeOnboarding } = useApp()
  const { generateResponse } = useAI()
  const { onboardingSession } = state
  
  const [currentInput, setCurrentInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    // Start with a greeting message
    if (state.messages.length === 0) {
      addMessage('assistant', "👋 Hello! I'm BuilderBuddy AI, your copilot for launching apps that make money.\n\nTo get started, just say '你好' and I'll guide you through turning your idea into a real product!")
    }
  }, [])

  const handleGreeting = async () => {
    if (currentInput.toLowerCase().includes('你好') || currentInput.toLowerCase().includes('hello')) {
      addMessage('user', currentInput)
      setCurrentInput('')
      setIsProcessing(true)

      try {
        const response = await generateResponse([
          {
            role: 'system',
            content: `You are BuilderBuddy AI, an expert at helping solo builders launch revenue-generating apps. The user just greeted you with '你好'. Start the onboarding by asking about:
            1. Their app/project idea (even if it's just a rough concept)
            2. What problem they want to solve
            3. Their technical experience level (beginner, intermediate, advanced)
            4. Their main goal (learning, side income, full business, etc.)
            
            Be friendly, encouraging, and ask these questions in a conversational way, not as a formal list.`
          },
          { role: 'user', content: currentInput }
        ])

        addMessage('assistant', response)
        setOnboardingStep('idea_gathering')
      } catch (error) {
        addMessage('assistant', "I'm having trouble connecting right now. Please try again in a moment.")
      } finally {
        setIsProcessing(false)
      }
    }
  }

  const handleIdeaGathering = async () => {
    if (!currentInput.trim()) return

    addMessage('user', currentInput)
    const userResponse = currentInput
    setCurrentInput('')
    setIsProcessing(true)

    try {
      const response = await generateResponse([
        {
          role: 'system',
          content: `The user has shared their initial idea and information. Now help them refine it by:
          1. Identifying the core user problem they want to solve
          2. Defining their target audience more clearly
          3. Extracting their main value proposition
          4. Asking about their preferred business model or suggesting options
          
          Based on their input, provide feedback and ask follow-up questions to refine their idea into a clear, focused concept.`
        },
        { role: 'user', content: userResponse }
      ])

      addMessage('assistant', response)
      setOnboardingStep('scope_refinement')
    } catch (error) {
      addMessage('assistant', "I'm having trouble processing that. Could you try rephrasing your idea?")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleScopeRefinement = async () => {
    if (!currentInput.trim()) return

    addMessage('user', currentInput)
    const userResponse = currentInput
    setCurrentInput('')
    setIsProcessing(true)

    try {
      const response = await generateResponse([
        {
          role: 'system',
          content: `Now generate a comprehensive project plan including:
          
          1. A refined one-liner for their project
          2. 3 specific MVP ideas they can build quickly
          3. Revenue model suggestions for each MVP
          4. Top 2 pain points to focus on (80/20 approach)
          5. A minimal launch blueprint with user acquisition and payment strategy
          6. Self-critique with risks and 24-hour validation steps
          
          Format this as a clear, actionable plan they can save and use.`
        },
        { role: 'user', content: userResponse }
      ])

      addMessage('assistant', response, { type: 'project_plan' })
      completeOnboarding()
    } catch (error) {
      addMessage('assistant', "I'm having trouble generating your plan. Let's try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    switch (onboardingSession.currentStep) {
      case 'greeting':
        handleGreeting()
        break
      case 'idea_gathering':
        handleIdeaGathering()
        break
      case 'scope_refinement':
        handleScopeRefinement()
        break
      default:
        break
    }
  }

  const getStepInfo = () => {
    switch (onboardingSession.currentStep) {
      case 'greeting':
        return {
          title: "Let's Get Started",
          description: "Say '你好' to begin your journey",
          icon: MessageCircle
        }
      case 'idea_gathering':
        return {
          title: "Tell Me About Your Idea",
          description: "Share your app concept and goals",
          icon: Sparkles
        }
      case 'scope_refinement':
        return {
          title: "Let's Refine Your Vision",
          description: "Help me understand your target audience and value prop",
          icon: Target
        }
      default:
        return {
          title: "Welcome",
          description: "Let's build something amazing",
          icon: MessageCircle
        }
    }
  }

  const stepInfo = getStepInfo()
  const StepIcon = stepInfo.icon

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <StepIcon className="w-8 h-8 text-white" />
        </div>
        <h1 className="heading1 mb-2">{stepInfo.title}</h1>
        <p className="body text-text-secondary">{stepInfo.description}</p>
      </div>

      <ChatInterface 
        onSubmit={handleSubmit}
        currentInput={currentInput}
        setCurrentInput={setCurrentInput}
        isProcessing={isProcessing}
        placeholder={
          onboardingSession.currentStep === 'greeting' 
            ? "Type '你好' to start..." 
            : "Share your thoughts..."
        }
      />
    </div>
  )
}

export default OnboardingFlow