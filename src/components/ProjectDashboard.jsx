import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Target, DollarSign, Users, Rocket, CheckCircle } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

function ProjectDashboard() {
  const { state, resetSession } = useApp()
  const { currentProject } = state

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="heading1 mb-2">Your Project Dashboard</h1>
        <p className="body text-text-secondary">
          Here's your complete project plan and next steps
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <div className="flex items-start gap-3 mb-4">
            <Target className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="heading2 mb-2">Project Overview</h3>
              <p className="body text-text-secondary mb-4">
                {currentProject.projectName || "Your AI-Powered Application"}
              </p>
              <div className="space-y-2">
                <div>
                  <span className="font-medium">Problem:</span>
                  <p className="text-text-secondary">
                    {currentProject.userProblem || "Solving a specific user pain point"}
                  </p>
                </div>
                <div>
                  <span className="font-medium">Target Audience:</span>
                  <p className="text-text-secondary">
                    {currentProject.targetAudience || "Early adopters and tech-savvy users"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3 mb-4">
            <DollarSign className="w-6 h-6 text-accent mt-1" />
            <div>
              <h3 className="heading2 mb-2">Monetization Strategy</h3>
              <div className="space-y-3">
                {currentProject.monetizationStrategies.length > 0 ? (
                  currentProject.monetizationStrategies.map((strategy, index) => (
                    <div key={index} className="p-3 bg-background rounded-lg">
                      <p className="font-medium">{strategy.name}</p>
                      <p className="text-sm text-text-secondary">{strategy.description}</p>
                    </div>
                  ))
                ) : (
                  <div className="space-y-2">
                    <div className="p-3 bg-background rounded-lg">
                      <p className="font-medium">Subscription Model</p>
                      <p className="text-sm text-text-secondary">Recurring revenue from premium features</p>
                    </div>
                    <div className="p-3 bg-background rounded-lg">
                      <p className="font-medium">Freemium</p>
                      <p className="text-sm text-text-secondary">Free tier with paid upgrades</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-start gap-3 mb-4">
          <Rocket className="w-6 h-6 text-primary mt-1" />
          <div className="flex-1">
            <h3 className="heading2 mb-4">MVP Ideas</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {currentProject.mvpIdeas.length > 0 ? (
                currentProject.mvpIdeas.map((mvp, index) => (
                  <div key={index} className="p-4 bg-background rounded-lg border border-gray-200">
                    <h4 className="font-medium mb-2">MVP {index + 1}</h4>
                    <p className="text-sm text-text-secondary mb-3">{mvp.description}</p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-primary">Key Features:</p>
                      <ul className="text-xs text-text-secondary">
                        {mvp.features?.map((feature, fIndex) => (
                          <li key={fIndex}>• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="p-4 bg-background rounded-lg border border-gray-200">
                    <h4 className="font-medium mb-2">Simple Landing Page</h4>
                    <p className="text-sm text-text-secondary mb-3">Validate your idea with early sign-ups</p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-primary">Key Features:</p>
                      <ul className="text-xs text-text-secondary">
                        <li>• Email capture</li>
                        <li>• Value proposition</li>
                        <li>• Social proof</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-gray-200">
                    <h4 className="font-medium mb-2">Core Feature Demo</h4>
                    <p className="text-sm text-text-secondary mb-3">Build the main functionality</p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-primary">Key Features:</p>
                      <ul className="text-xs text-text-secondary">
                        <li>• Main user flow</li>
                        <li>• Basic UI/UX</li>
                        <li>• User feedback loop</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-gray-200">
                    <h4 className="font-medium mb-2">Full Beta Version</h4>
                    <p className="text-sm text-text-secondary mb-3">Complete product with payments</p>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-primary">Key Features:</p>
                      <ul className="text-xs text-text-secondary">
                        <li>• Payment integration</li>
                        <li>• User accounts</li>
                        <li>• Analytics</li>
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle className="w-6 h-6 text-accent mt-1" />
          <div className="flex-1">
            <h3 className="heading2 mb-4">24-Hour Action Plan</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-primary" />
                <span className="flex-1">Set up a simple landing page to test interest</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-primary" />
                <span className="flex-1">Create social media posts to gauge reaction</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-primary" />
                <span className="flex-1">Reach out to 5 potential users for feedback</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-primary" />
                <span className="flex-1">Research competitors and pricing strategies</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex gap-4 justify-center">
        <Button variant="outline" onClick={resetSession}>
          Start New Project
        </Button>
        <Button variant="primary">
          Export Project Plan
        </Button>
      </div>
    </div>
  )
}

export default ProjectDashboard