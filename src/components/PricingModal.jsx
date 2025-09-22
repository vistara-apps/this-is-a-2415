import React from 'react'
import { X, Check, Zap, Crown, Rocket } from 'lucide-react'
import Button from './Button'
import Card from './Card'

const PricingModal = ({ onClose }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      features: [
        '5 AI conversations per month',
        'Basic idea refinement',
        'Simple MVP suggestions',
        'Community support'
      ],
      limitations: [
        'Limited AI interactions',
        'No export features',
        'Basic templates only'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '$15',
      period: 'month',
      icon: Crown,
      features: [
        'Unlimited AI conversations',
        'Advanced idea scoping',
        'Detailed MVP blueprints',
        'Launch strategy generation',
        'Pain point prioritization',
        'Technical feasibility analysis',
        'Export to PDF/Notion',
        'Priority support'
      ],
      limitations: [],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Launchpad',
      price: '$49',
      period: 'month',
      icon: Rocket,
      features: [
        'Everything in Pro',
        '2 monthly strategy consultations',
        'Early access to new features',
        'Custom launch playbooks',
        'Direct founder feedback',
        'Community of builders',
        'Tool recommendations & discounts'
      ],
      limitations: [],
      cta: 'Launch Faster',
      popular: false
    }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl shadow-dialog max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-heading1">Choose Your Plan</h2>
            <p className="text-caption mt-1">Start building smarter, launch faster</p>
          </div>
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const IconComponent = plan.icon
              return (
                <Card 
                  key={plan.name} 
                  className={`relative ${plan.popular ? 'ring-2 ring-accent shadow-lg' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-3">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-heading2 mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-caption">/{plan.period}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-body">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant={plan.popular ? 'accent' : 'outline'} 
                    className="w-full"
                    onClick={onClose}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              )
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-caption mb-4">
              🔥 Limited Time: Get 50% off your first month with code LAUNCH50
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span>✅ 14-day money-back guarantee</span>
              <span>✅ Cancel anytime</span>
              <span>✅ No setup fees</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PricingModal