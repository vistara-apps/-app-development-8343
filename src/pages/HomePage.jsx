import React from 'react'
import { Link } from 'react-router-dom'
import { Play, Upload, Zap, Share2, Check } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Upload,
      title: 'Batch Upload & Tagging',
      description: 'Upload multiple drawings at once and organize them with smart tagging'
    },
    {
      icon: Zap,
      title: 'Pre-set Animation Templates',
      description: 'Choose from professional animation templates - no coding required'
    },
    {
      icon: Play,
      title: 'Flexible Reordering',
      description: 'Drag and drop to arrange your drawings into perfect sequences'
    },
    {
      icon: Share2,
      title: 'Social Media Ready',
      description: 'Export in formats optimized for Instagram, TikTok, Twitter and more'
    }
  ]
  
  const pricing = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        '5 animations per month',
        '100MB storage',
        'Basic templates',
        'Standard export quality'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$10',
      period: 'month',
      features: [
        'Unlimited animations',
        '10GB storage',
        'All animation templates',
        'HD export quality',
        'Priority support'
      ],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Creator',
      price: '$25',
      period: 'month',
      features: [
        'Everything in Pro',
        '50GB storage',
        'Exclusive templates',
        '4K export quality',
        'White-label exports',
        'API access'
      ],
      cta: 'Go Creator',
      popular: false
    }
  ]
  
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="container py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-display mb-6">
            Turn your drawings into <span className="text-primary">shareable social media animations</span>, effortlessly.
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Upload your artwork, choose an animation template, and export ready-to-share videos for Instagram, TikTok, and more. No animation experience required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="bg-primary text-white px-8 py-4 rounded-md hover:bg-primary/90 transition-colors text-lg font-medium"
            >
              Start Creating Free
            </Link>
            <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-md hover:bg-gray-50 transition-colors text-lg font-medium">
              Watch Demo
            </button>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-display mb-4">Everything you need to animate your art</h2>
          <p className="text-xl text-gray-600">Simple tools that make complex animations possible</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-heading mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>
      
      {/* Pricing Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-display mb-4">Choose your plan</h2>
          <p className="text-xl text-gray-600">Start free, upgrade when you're ready</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricing.map((plan, index) => (
            <div
              key={index}
              className={`bg-surface rounded-lg p-8 shadow-card relative ${
                plan.popular ? 'border-2 border-primary' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-heading mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 ml-1">/{plan.period}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-accent mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button
                className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                  plan.popular
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-primary text-white py-20">
        <div className="container text-center">
          <h2 className="text-display mb-4">Ready to bring your drawings to life?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators who are already using CanvasFlow
          </p>
          <Link
            to="/dashboard"
            className="bg-white text-primary px-8 py-4 rounded-md hover:bg-gray-100 transition-colors text-lg font-medium inline-block"
          >
            Start Your Free Account
          </Link>
        </div>
      </section>
    </div>
  )
}