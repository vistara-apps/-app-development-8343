import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Play, Upload, Grid3X3, Settings, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function AppShell({ children, variant = 'default' }) {
  const location = useLocation()
  const { state } = useApp()
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Grid3X3 },
    { name: 'Upload', href: '/upload', icon: Upload },
    { name: 'Projects', href: '/projects', icon: Play },
  ]
  
  if (variant === 'default') {
    return (
      <div className="min-h-screen bg-bg">
        <header className="bg-surface shadow-card">
          <div className="container">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <Play className="w-5 h-5 text-white" />
                </div>
                <span className="text-heading text-gray-900">CanvasFlow</span>
              </Link>
              
              <div className="flex items-center space-x-4">
                <Link 
                  to="/dashboard"
                  className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </header>
        
        <main>{children}</main>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-bg">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-surface shadow-card min-h-screen">
          <div className="p-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Play className="w-5 h-5 text-white" />
              </div>
              <span className="text-heading text-gray-900">CanvasFlow</span>
            </Link>
          </div>
          
          <nav className="px-6 pb-6">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                        isActive 
                          ? 'bg-primary text-white' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          
          <div className="absolute bottom-0 w-64 p-6 border-t">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{state.user.email}</p>
                <p className="text-xs text-gray-500 capitalize">{state.user.subscriptionTier} Plan</p>
              </div>
            </div>
          </div>
        </aside>
        
        {/* Main content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}