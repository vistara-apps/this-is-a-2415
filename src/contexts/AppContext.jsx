import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: null,
    email: null,
    subscriptionTier: 'free',
    technicalExperienceLevel: null,
  },
  currentProject: {
    projectId: null,
    projectName: '',
    userProblem: '',
    targetAudience: '',
    coreFeatures: [],
    mvpIdeas: [],
    monetizationStrategies: [],
  },
  onboardingSession: {
    sessionId: null,
    timestamp: null,
    userResponses: [],
    currentStep: 'greeting',
    isComplete: false,
  },
  messages: [],
  isLoading: false,
  error: null,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      }
    case 'SET_PROJECT':
      return {
        ...state,
        currentProject: { ...state.currentProject, ...action.payload }
      }
    case 'SET_ONBOARDING_STEP':
      return {
        ...state,
        onboardingSession: {
          ...state.onboardingSession,
          currentStep: action.payload,
          timestamp: new Date().toISOString()
        }
      }
    case 'ADD_USER_RESPONSE':
      return {
        ...state,
        onboardingSession: {
          ...state.onboardingSession,
          userResponses: [...state.onboardingSession.userResponses, action.payload]
        }
      }
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload]
      }
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      }
    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        onboardingSession: {
          ...state.onboardingSession,
          isComplete: true
        }
      }
    case 'RESET_SESSION':
      return {
        ...initialState,
        user: state.user
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize session ID on mount
  useEffect(() => {
    if (!state.onboardingSession.sessionId) {
      dispatch({
        type: 'SET_ONBOARDING_STEP',
        payload: 'greeting'
      })
    }
  }, [])

  const addMessage = (role, content, metadata = {}) => {
    const message = {
      id: Date.now() + Math.random(),
      role,
      content,
      timestamp: new Date().toISOString(),
      ...metadata
    }
    dispatch({ type: 'ADD_MESSAGE', payload: message })
    return message
  }

  const setUser = (userData) => {
    dispatch({ type: 'SET_USER', payload: userData })
  }

  const setProject = (projectData) => {
    dispatch({ type: 'SET_PROJECT', payload: projectData })
  }

  const setOnboardingStep = (step) => {
    dispatch({ type: 'SET_ONBOARDING_STEP', payload: step })
  }

  const addUserResponse = (response) => {
    dispatch({ type: 'ADD_USER_RESPONSE', payload: response })
  }

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }

  const completeOnboarding = () => {
    dispatch({ type: 'COMPLETE_ONBOARDING' })
  }

  const resetSession = () => {
    dispatch({ type: 'RESET_SESSION' })
  }

  const value = {
    state,
    addMessage,
    setUser,
    setProject,
    setOnboardingStep,
    addUserResponse,
    setLoading,
    setError,
    completeOnboarding,
    resetSession,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}