import React, { useState } from 'react'
import AppShell from './components/AppShell'
import ChatInterface from './components/ChatInterface'
import PricingModal from './components/PricingModal'
import { AIProvider } from './contexts/AIContext'
import { UserProvider } from './contexts/UserContext'

function App() {
  const [showPricing, setShowPricing] = useState(false)

  return (
    <UserProvider>
      <AIProvider>
        <div className="min-h-screen bg-bg">
          <AppShell onShowPricing={() => setShowPricing(true)}>
            <ChatInterface />
          </AppShell>
          {showPricing && (
            <PricingModal onClose={() => setShowPricing(false)} />
          )}
        </div>
      </AIProvider>
    </UserProvider>
  )
}

export default App