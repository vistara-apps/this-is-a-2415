import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: null,
    email: null,
    subscriptionTier: 'free',
    currentProject: null,
    technicalLevel: null,
    onboardingComplete: false
  })

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }))
  }

  const createProject = (projectData) => {
    const project = {
      projectId: Date.now(),
      userId: user.userId,
      createdAt: new Date().toISOString(),
      ...projectData
    }
    updateUser({ currentProject: project })
    return project
  }

  return (
    <UserContext.Provider value={{ 
      user, 
      updateUser, 
      createProject 
    }}>
      {children}
    </UserContext.Provider>
  )
}