import React from 'react'
import { Lightbulb, Zap, Users } from 'lucide-react'
import Button from './Button'

const AppShell = ({ children, onShowPricing }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-heading2 text-text-primary">BuilderBuddy AI</h1>
                <p className="text-caption">Your AI copilot for launching apps fast</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={onShowPricing}>
                Pricing
              </Button>
              <Button variant="primary">
                Sign Up Free
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <Lightbulb className="w-5 h-5 text-accent" />
                <span className="text-heading2">Ideation</span>
              </div>
              <p className="text-caption">AI-powered idea refinement and scoping</p>
            </div>
            
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-heading2">MVP Strategy</span>
              </div>
              <p className="text-caption">Actionable plans for quick launches</p>
            </div>
            
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <Users className="w-5 h-5 text-accent" />
                <span className="text-heading2">Launch Support</span>
              </div>
              <p className="text-caption">User acquisition and monetization guidance</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell