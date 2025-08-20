import React, { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, Download } from 'lucide-react'

export default function AnimationPreview({ drawings = [], animationSettings = {} }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentFrame, setCurrentFrame] = useState(0)
  const [progress, setProgress] = useState(0)
  
  const {
    template = 'fade',
    speed = 500,
    loop = true
  } = animationSettings
  
  useEffect(() => {
    if (!isPlaying || drawings.length === 0) return
    
    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        const next = (prev + 1) % drawings.length
        setProgress(((next + 1) / drawings.length) * 100)
        return next
      })
    }, speed)
    
    return () => clearInterval(interval)
  }, [isPlaying, drawings.length, speed])
  
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }
  
  const handleReset = () => {
    setIsPlaying(false)
    setCurrentFrame(0)
    setProgress(0)
  }
  
  const currentDrawing = drawings[currentFrame]
  
  if (!drawings.length) {
    return (
      <div className="bg-surface rounded-lg p-8 text-center shadow-card">
        <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
          <Play className="w-12 h-12 text-gray-400" />
        </div>
        <p className="text-gray-500">Add drawings to preview animation</p>
      </div>
    )
  }
  
  const getAnimationClass = () => {
    switch (template) {
      case 'slide':
        return 'animate-slide-up'
      case 'bounce':
        return 'animate-bounce'
      case 'fade':
      default:
        return 'animate-fade-in'
    }
  }
  
  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="aspect-square bg-gray-50 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
        {currentDrawing && (
          <img
            key={currentFrame}
            src={currentDrawing.storageURL}
            alt={currentDrawing.fileName}
            className={`max-w-full max-h-full object-contain ${getAnimationClass()}`}
          />
        )}
      </div>
      
      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePlayPause}
            className="p-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          
          <button
            onClick={handleReset}
            className="p-2 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
        
        <div className="text-sm text-gray-500">
          Frame {currentFrame + 1} of {drawings.length}
        </div>
        
        <button className="p-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors">
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}