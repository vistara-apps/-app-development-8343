import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, Play } from 'lucide-react'
import { useApp } from '../context/AppContext'
import SortableList from '../components/SortableList'
import AnimationPreview from '../components/AnimationPreview'
import ExportSettings from '../components/ExportSettings'

export default function ProjectPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const [showDrawingSelector, setShowDrawingSelector] = useState(false)
  
  const project = state.projects.find(p => p.projectId === id)
  const projectDrawings = project?.drawingOrder.map(drawingId => 
    state.drawings.find(d => d.drawingId === drawingId)
  ).filter(Boolean) || []
  
  useEffect(() => {
    if (project) {
      dispatch({
        type: 'SET_CURRENT_PROJECT',
        payload: project
      })
    }
  }, [project, dispatch])
  
  if (!project) {
    return (
      <div className="text-center py-20">
        <h1 className="text-heading mb-4">Project not found</h1>
        <button
          onClick={() => navigate('/dashboard')}
          className="text-primary hover:underline"
        >
          Return to Dashboard
        </button>
      </div>
    )
  }
  
  const handleSortEnd = ({ oldIndex, newIndex }) => {
    const newOrder = [...project.drawingOrder]
    const [movedItem] = newOrder.splice(oldIndex, 1)
    newOrder.splice(newIndex, 0, movedItem)
    
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: {
        ...project,
        drawingOrder: newOrder
      }
    })
  }
  
  const handleAddDrawings = (selectedDrawingIds) => {
    const newOrder = [...project.drawingOrder, ...selectedDrawingIds]
    
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: {
        ...project,
        drawingOrder: newOrder
      }
    })
    
    setShowDrawingSelector(false)
  }
  
  const handleSettingsChange = (newSettings) => {
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: {
        ...project,
        animationSettings: newSettings
      }
    })
  }
  
  const handleExport = () => {
    // In a real app, this would trigger the export process
    alert('Export functionality would be implemented here!')
  }
  
  const availableDrawings = state.drawings.filter(
    drawing => !project.drawingOrder.includes(drawing.drawingId)
  )
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="flex-1">
          <h1 className="text-display">{project.projectName}</h1>
          <p className="text-gray-600 mt-1">
            {projectDrawings.length} drawings • {project.animationSettings.template} template
          </p>
        </div>
        
        <button
          onClick={() => setShowDrawingSelector(true)}
          className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Drawings</span>
        </button>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Drawing Sequence */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h2 className="text-heading mb-4">Drawing Sequence</h2>
            
            {projectDrawings.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No drawings added</h3>
                <p className="text-gray-600 mb-4">Add drawings to create your animation sequence</p>
                <button
                  onClick={() => setShowDrawingSelector(true)}
                  className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Add Drawings
                </button>
              </div>
            ) : (
              <SortableList
                items={projectDrawings}
                onSortEnd={handleSortEnd}
                variant="projectItems"
              />
            )}
          </div>
        </div>
        
        {/* Right Column - Preview and Settings */}
        <div className="space-y-6">
          {/* Animation Preview */}
          <div>
            <h2 className="text-heading mb-4">Preview</h2>
            <AnimationPreview
              drawings={projectDrawings}
              animationSettings={project.animationSettings}
            />
          </div>
          
          {/* Export Settings */}
          <ExportSettings
            settings={project.animationSettings}
            onSettingsChange={handleSettingsChange}
            onExport={handleExport}
          />
        </div>
      </div>
      
      {/* Drawing Selector Modal */}
      {showDrawingSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 max-w-4xl w-full max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-heading">Add Drawings to Project</h3>
              <button
                onClick={() => setShowDrawingSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            {availableDrawings.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">All your drawings are already in this project!</p>
              </div>
            ) : (
              <DrawingSelector
                drawings={availableDrawings}
                onAdd={handleAddDrawings}
                onCancel={() => setShowDrawingSelector(false)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function DrawingSelector({ drawings, onAdd, onCancel }) {
  const [selectedDrawings, setSelectedDrawings] = useState([])
  
  const toggleDrawing = (drawingId) => {
    setSelectedDrawings(prev =>
      prev.includes(drawingId)
        ? prev.filter(id => id !== drawingId)
        : [...prev, drawingId]
    )
  }
  
  const handleAdd = () => {
    if (selectedDrawings.length > 0) {
      onAdd(selectedDrawings)
    }
  }
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {drawings.map((drawing) => (
          <div
            key={drawing.drawingId}
            className={`bg-gray-50 rounded-lg p-4 cursor-pointer transition-all ${
              selectedDrawings.includes(drawing.drawingId)
                ? 'ring-2 ring-primary bg-primary/5'
                : 'hover:bg-gray-100'
            }`}
            onClick={() => toggleDrawing(drawing.drawingId)}
          >
            <img
              src={drawing.storageURL}
              alt={drawing.fileName}
              className="w-full h-24 object-cover rounded mb-2"
            />
            <h4 className="text-sm font-medium text-gray-900 truncate">
              {drawing.fileName}
            </h4>
            <p className="text-xs text-gray-500 mt-1">
              {drawing.tags.length} tags
            </p>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t">
        <p className="text-sm text-gray-600">
          {selectedDrawings.length} drawing{selectedDrawings.length !== 1 ? 's' : ''} selected
        </p>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={selectedDrawings.length === 0}
            className={`px-6 py-2 rounded-md transition-colors ${
              selectedDrawings.length > 0
                ? 'bg-primary text-white hover:bg-primary/90'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Add Selected
          </button>
        </div>
      </div>
    </div>
  )
}