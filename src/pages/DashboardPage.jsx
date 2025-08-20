import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter, Grid, List } from 'lucide-react'
import { useApp } from '../context/AppContext'
import UploadArea from '../components/UploadArea'
import TagInput from '../components/TagInput'

export default function DashboardPage() {
  const { state, dispatch } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedDrawing, setSelectedDrawing] = useState(null)
  
  const filteredDrawings = state.drawings.filter(drawing =>
    drawing.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drawing.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )
  
  const handleCreateProject = () => {
    const newProject = {
      projectId: `project-${Date.now()}`,
      userId: state.user.userId,
      projectName: `New Project ${state.projects.length + 1}`,
      drawingOrder: [],
      animationSettings: {
        template: 'fade',
        speed: 500,
        loop: true
      },
      createdAt: new Date().toISOString()
    }
    
    dispatch({
      type: 'CREATE_PROJECT',
      payload: newProject
    })
  }
  
  const handleUpdateDrawingTags = (drawingId, tags) => {
    dispatch({
      type: 'UPDATE_DRAWING_TAGS',
      payload: { drawingId, tags }
    })
    setSelectedDrawing(null)
  }
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display">Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your drawings and create animations</p>
        </div>
        
        <button
          onClick={handleCreateProject}
          className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Drawings</p>
              <p className="text-2xl font-bold text-gray-900">{state.drawings.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Grid className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Projects</p>
              <p className="text-2xl font-bold text-gray-900">{state.projects.length}</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Plus className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Plan</p>
              <p className="text-2xl font-bold text-gray-900 capitalize">{state.user.subscriptionTier}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">⭐</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Upload Area */}
      {state.drawings.length === 0 && (
        <div className="bg-surface rounded-lg p-8 shadow-card">
          <h2 className="text-heading mb-4">Get started by uploading your drawings</h2>
          <UploadArea variant="dragAndDrop" />
        </div>
      )}
      
      {/* Drawings Library */}
      {state.drawings.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-heading">Your Drawings</h2>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search drawings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              {/* View Mode Toggle */}
              <div className="flex items-center space-x-1 bg-gray-100 rounded-md p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Drawings Grid/List */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4' : 'space-y-3'}>
            {filteredDrawings.map((drawing) => (
              <div
                key={drawing.drawingId}
                className={`bg-surface rounded-lg shadow-card overflow-hidden cursor-pointer hover:shadow-lg transition-shadow ${
                  viewMode === 'list' ? 'flex items-center p-4 space-x-4' : 'p-4'
                }`}
                onClick={() => setSelectedDrawing(drawing)}
              >
                <img
                  src={drawing.storageURL}
                  alt={drawing.fileName}
                  className={viewMode === 'list' ? 'w-16 h-16 object-cover rounded' : 'w-full h-32 object-cover rounded mb-3'}
                />
                
                <div className={viewMode === 'list' ? 'flex-1' : ''}>
                  <h3 className="font-medium text-gray-900 truncate">{drawing.fileName}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {drawing.tags.length} tags
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Add More Button */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <UploadArea variant="default" />
          </div>
        </div>
      )}
      
      {/* Recent Projects */}
      {state.projects.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-heading">Recent Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.projects.map((project) => (
              <Link
                key={project.projectId}
                to={`/project/${project.projectId}`}
                className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow"
              >
                <h3 className="font-medium text-gray-900 mb-2">{project.projectName}</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {project.drawingOrder.length} drawings • {project.animationSettings.template} template
                </p>
                <p className="text-xs text-gray-400">
                  Created {new Date(project.createdAt).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
      
      {/* Drawing Detail Modal */}
      {selectedDrawing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 max-w-lg w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-heading">Edit Drawing</h3>
              <button
                onClick={() => setSelectedDrawing(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <img
              src={selectedDrawing.storageURL}
              alt={selectedDrawing.fileName}
              className="w-full h-48 object-cover rounded mb-4"
            />
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File Name
                </label>
                <input
                  type="text"
                  value={selectedDrawing.fileName}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags
                </label>
                <TagInput
                  tags={selectedDrawing.tags}
                  onChange={(tags) => handleUpdateDrawingTags(selectedDrawing.drawingId, tags)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}