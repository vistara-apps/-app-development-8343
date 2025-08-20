import React from 'react'
import { SortableContainer, SortableElement } from 'react-sortable-hoc'
import { GripVertical, Tag, Clock } from 'lucide-react'

const SortableItem = SortableElement(({ drawing, variant }) => {
  if (variant === 'drawings') {
    return (
      <div className="bg-surface rounded-lg p-4 shadow-card flex items-center space-x-4">
        <GripVertical className="w-5 h-5 text-gray-400 cursor-grab" />
        
        <img
          src={drawing.storageURL}
          alt={drawing.fileName}
          className="w-16 h-16 object-cover rounded-md"
        />
        
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{drawing.fileName}</h3>
          <div className="flex items-center space-x-4 mt-1">
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{new Date(drawing.createdAt).toLocaleDateString()}</span>
            </div>
            
            {drawing.tags.length > 0 && (
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <Tag className="w-4 h-4" />
                <span>{drawing.tags.slice(0, 2).join(', ')}</span>
                {drawing.tags.length > 2 && <span>+{drawing.tags.length - 2}</span>}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="bg-surface rounded-lg p-3 shadow-card flex items-center space-x-3">
      <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
      <img
        src={drawing.storageURL}
        alt={drawing.fileName}
        className="w-12 h-12 object-cover rounded"
      />
      <span className="text-sm font-medium text-gray-900">{drawing.fileName}</span>
    </div>
  )
})

const SortableList = SortableContainer(({ items, variant }) => {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <SortableItem
          key={item.drawingId}
          index={index}
          drawing={item}
          variant={variant}
        />
      ))}
    </div>
  )
})

export default function SortableListWrapper({ items, onSortEnd, variant = 'drawings' }) {
  return (
    <SortableList
      items={items}
      onSortEnd={onSortEnd}
      variant={variant}
      useDragHandle
    />
  )
}