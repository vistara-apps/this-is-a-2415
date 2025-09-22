import React from 'react'
import { useApp } from '../contexts/AppContext'
import Header from './Header'
import ChatInterface from './ChatInterface'
import OnboardingFlow from './OnboardingFlow'
import ProjectDashboard from './ProjectDashboard'

function AppShell() {
  const { state } = useApp()
  const { onboardingSession, currentProject } = state

  const renderMainContent = () => {
    if (!onboardingSession.isComplete) {
      return <OnboardingFlow />
    }

    if (currentProject.projectId) {
      return <ProjectDashboard />
    }

    return <ChatInterface />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-6xl px-6 py-8">
        {renderMainContent()}
      </main>
    </div>
  )
}

export default AppShell