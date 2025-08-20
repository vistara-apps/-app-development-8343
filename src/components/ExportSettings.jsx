import React, { useState } from 'react'
import { Download, Settings } from 'lucide-react'

const ANIMATION_TEMPLATES = [
  { id: 'fade', name: 'Fade', description: 'Smooth fade between frames' },
  { id: 'slide', name: 'Slide', description: 'Slide in from bottom' },
  { id: 'bounce', name: 'Bounce', description: 'Bouncy entrance effect' },
  { id: 'zoom', name: 'Zoom', description: 'Scale in animation' }
]

const SOCIAL_PLATFORMS = [
  { id: 'instagram', name: 'Instagram Stories', ratio: '9:16', size: '1080x1920' },
  { id: 'instagram-post', name: 'Instagram Post', ratio: '1:1', size: '1080x1080' },
  { id: 'tiktok', name: 'TikTok', ratio: '9:16', size: '1080x1920' },
  { id: 'twitter', name: 'Twitter/X', ratio: '16:9', size: '1200x675' },
  { id: 'custom', name: 'Custom', ratio: 'Custom', size: 'Custom' }
]

export default function ExportSettings({ 
  settings = {}, 
  onSettingsChange, 
  onExport,
  variant = 'default' 
}) {
  const [activeTab, setActiveTab] = useState('animation')
  
  const handleSettingChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    })
  }
  
  if (variant === 'platformSpecific') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-heading mb-4">Export Settings</h3>
        
        <div className="space-y-6">
          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Platform
            </label>
            <div className="grid grid-cols-1 gap-2">
              {SOCIAL_PLATFORMS.map((platform) => (
                <label
                  key={platform.id}
                  className={`flex items-center space-x-3 p-3 border rounded-md cursor-pointer hover:bg-gray-50 ${
                    settings.platform === platform.id ? 'border-primary bg-primary/5' : 'border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="platform"
                    value={platform.id}
                    checked={settings.platform === platform.id}
                    onChange={(e) => handleSettingChange('platform', e.target.value)}
                    className="text-primary"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{platform.name}</div>
                    <div className="text-sm text-gray-500">{platform.ratio} • {platform.size}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          
          {/* Export Button */}
          <button
            onClick={onExport}
            className="w-full bg-accent text-white py-3 px-4 rounded-md hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2"
          >
            <Download className="w-5 h-5" />
            <span>Export Animation</span>
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div className="bg-surface rounded-lg shadow-card">
      {/* Tabs */}
      <div className="border-b">
        <div className="flex">
          <button
            onClick={() => setActiveTab('animation')}
            className={`px-6 py-3 text-sm font-medium border-b-2 ${
              activeTab === 'animation'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Animation
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`px-6 py-3 text-sm font-medium border-b-2 ${
              activeTab === 'export'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Export
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {activeTab === 'animation' && (
          <div className="space-y-6">
            {/* Template Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Animation Template
              </label>
              <div className="grid grid-cols-1 gap-2">
                {ANIMATION_TEMPLATES.map((template) => (
                  <label
                    key={template.id}
                    className={`flex items-center space-x-3 p-3 border rounded-md cursor-pointer hover:bg-gray-50 ${
                      settings.template === template.id ? 'border-primary bg-primary/5' : 'border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="template"
                      value={template.id}
                      checked={settings.template === template.id}
                      onChange={(e) => handleSettingChange('template', e.target.value)}
                      className="text-primary"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{template.name}</div>
                      <div className="text-sm text-gray-500">{template.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Speed Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Animation Speed
              </label>
              <input
                type="range"
                min="100"
                max="2000"
                step="100"
                value={settings.speed || 500}
                onChange={(e) => handleSettingChange('speed', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>Fast</span>
                <span>{settings.speed || 500}ms</span>
                <span>Slow</span>
              </div>
            </div>
            
            {/* Loop Option */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="loop"
                checked={settings.loop !== false}
                onChange={(e) => handleSettingChange('loop', e.target.checked)}
                className="text-primary"
              />
              <label htmlFor="loop" className="text-sm font-medium text-gray-700">
                Loop animation
              </label>
            </div>
          </div>
        )}
        
        {activeTab === 'export' && (
          <div className="space-y-6">
            {/* Format Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Export Format
              </label>
              <select
                value={settings.format || 'mp4'}
                onChange={(e) => handleSettingChange('format', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="mp4">MP4 Video</option>
                <option value="gif">GIF Animation</option>
                <option value="webm">WebM Video</option>
              </select>
            </div>
            
            {/* Quality */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quality
              </label>
              <select
                value={settings.quality || 'high'}
                onChange={(e) => handleSettingChange('quality', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low (Faster export)</option>
                <option value="medium">Medium</option>
                <option value="high">High (Best quality)</option>
              </select>
            </div>
            
            {/* Export Button */}
            <button
              onClick={onExport}
              className="w-full bg-accent text-white py-3 px-4 rounded-md hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Export Animation</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}