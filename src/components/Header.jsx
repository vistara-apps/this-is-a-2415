import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Rocket, User, Settings } from 'lucide-react'
import Button from './ui/Button'
import Dropdown from './ui/Dropdown'

function Header() {
  const { state, resetSession } = useApp()
  const { user, onboardingSession } = state

  return (
    <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <h1 className="heading2 text-text-primary">BuilderBuddy AI</h1>
          </div>

          <div className="flex items-center gap-4">
            {onboardingSession.isComplete && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={resetSession}
              >
                New Project
              </Button>
            )}
            
            <Dropdown
              trigger={
                <Button variant="secondary" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  {user.subscriptionTier === 'free' ? 'Free' : 'Pro'}
                </Button>
              }
              items={[
                { label: 'Account Settings', icon: Settings },
                { label: 'Upgrade to Pro', icon: Rocket },
              ]}
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header